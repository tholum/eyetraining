import bcrypt from 'bcryptjs';
import 'reflect-metadata';

import { AppDataSource } from './config';
import { User, UserRole } from './entities/User';

let isInitialized = false;

export async function initializeDatabase(): Promise<typeof AppDataSource> {
  if (isInitialized) {
    return AppDataSource;
  }

  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      console.warn('✅ Database connection established');
    }

    // Create default admin user from environment variables
    await createDefaultAdmin();

    isInitialized = true;
    return AppDataSource;
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    throw error;
  }
}

async function createDefaultAdmin(): Promise<void> {
  const adminUsername = process.env['ADMIN_USERNAME'] ?? 'admin';
  const adminPassword = process.env['ADMIN_PASSWORD'] ?? 'admin123';
  const adminEmail = process.env['ADMIN_EMAIL'] ?? 'admin@example.com';

  const userRepository = AppDataSource.getRepository(User);

  // Check if admin user already exists
  const existingAdmin = await userRepository.findOne({
    where: { username: adminUsername },
  });

  if (existingAdmin) {
    // Update password if it changed (compare with hashed version)
    const passwordMatch = await bcrypt.compare(adminPassword, existingAdmin.password);

    if (!passwordMatch) {
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      existingAdmin.password = hashedPassword;
      existingAdmin.email = adminEmail;
      await userRepository.save(existingAdmin);
      console.warn('🔄 Admin user password updated');
    } else {
      console.warn('ℹ️  Admin user already exists');
    }
  } else {
    // Create new admin user
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    const admin = userRepository.create({
      username: adminUsername,
      email: adminEmail,
      password: hashedPassword,
      role: UserRole.ADMIN,
    });

    await userRepository.save(admin);
    console.warn('✅ Default admin user created');
  }
}

export function getDataSource(): typeof AppDataSource {
  if (!AppDataSource.isInitialized) {
    throw new Error('Database not initialized. Call initializeDatabase() first.');
  }
  return AppDataSource;
}
