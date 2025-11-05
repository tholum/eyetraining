'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  TextField,
  Typography,
} from '@mui/material';

export default function SignInPage(): React.JSX.Element {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent): Promise<void> => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await signIn('credentials', {
        username,
        password,
        redirect: false,
      });

      if (result.error) {
        setError('Invalid username or password');
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 56,
            height: 56,
            borderRadius: '50%',
            bgcolor: 'primary.main',
            mb: 2,
          }}
        >
          <LockOutlinedIcon sx={{ color: 'white' }} />
        </Box>
        <Typography gutterBottom component="h1" variant="h5">
          Sign In
        </Typography>
        <Card sx={{ mt: 3, width: '100%' }}>
          <CardContent>
            <Box
              component="form"
              sx={{ mt: 1 }}
              onSubmit={(e: FormEvent) => {
                void handleSubmit(e);
              }}
            >
              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}
              <TextField
                autoFocus
                fullWidth
                required
                autoComplete="username"
                disabled={loading}
                id="username"
                label="Username"
                margin="normal"
                name="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                }}
              />
              <TextField
                fullWidth
                required
                autoComplete="current-password"
                disabled={loading}
                id="password"
                label="Password"
                margin="normal"
                name="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
              />
              <Button
                fullWidth
                disabled={loading}
                sx={{ mt: 3, mb: 2 }}
                type="submit"
                variant="contained"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </Button>
              <Typography align="center" color="text.secondary" variant="body2">
                Default credentials: admin / admin123
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
