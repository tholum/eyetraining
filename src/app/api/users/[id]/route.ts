import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import bcrypt from 'bcryptjs';
import type { Repository } from 'typeorm';

import { requireAdmin } from '@/lib/auth/utils';
import { User } from '@/lib/db/entities/User';
import type { UserRole } from '@/lib/db/entities/User';
import { getDataSource } from '@/lib/db/init';

interface UpdateUserBody {
  username?: string;
  email?: string;
  password?: string;
  role?: UserRole;
}

async function checkUserConflict(
  userRepository: Repository<User>,
  userId: number,
  username?: string,
  email?: string,
): Promise<boolean> {
  if (!username && !email) {
    return false;
  }

  const existingUser = await userRepository
    .createQueryBuilder('user')
    .where(username ? 'user.username = :username' : '1=0', { username })
    .orWhere(email ? 'user.email = :email' : '1=0', { email })
    .andWhere('user.id != :userId', { userId })
    .getOne();

  return !!existingUser;
}

async function updateUserFields(user: User, body: UpdateUserBody): Promise<void> {
  const { username, email, role, password } = body;

  if (username !== undefined) {
    user.username = username;
  }
  if (email !== undefined) {
    user.email = email;
  }
  if (role !== undefined) {
    user.role = role;
  }
  if (password !== undefined) {
    user.password = await bcrypt.hash(password, 10);
  }
}

// PATCH /api/users/[id] - Update user
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    await requireAdmin();

    const { id } = await params;
    const body = (await request.json()) as UpdateUserBody;
    const { username, email } = body;

    const dataSource = getDataSource();
    const userRepository = dataSource.getRepository(User);

    const user = await userRepository.findOne({
      where: { id: parseInt(id) },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const hasConflict = await checkUserConflict(userRepository, user.id, username, email);
    if (hasConflict) {
      return NextResponse.json({ error: 'Username or email already exists' }, { status: 409 });
    }

    await updateUserFields(user, body);
    await userRepository.save(user);

    // Remove password from response
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...sanitizedUser } = user;

    return NextResponse.json(sanitizedUser);
  } catch (error) {
    if (error instanceof Error && error.message === 'Admin access required') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Error updating user:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE /api/users/[id] - Delete user
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    await requireAdmin();

    const { id } = await params;

    const dataSource = getDataSource();
    const userRepository = dataSource.getRepository(User);

    const user = await userRepository.findOne({
      where: { id: parseInt(id) },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    await userRepository.remove(user);

    return NextResponse.json({ message: 'User deleted successfully' });
  } catch (error) {
    if (error instanceof Error && error.message === 'Admin access required') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    console.error('Error deleting user:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
