'use client';

import { useSession } from 'next-auth/react';

import PersonIcon from '@mui/icons-material/Person';
import SecurityIcon from '@mui/icons-material/Security';
import { Box, Card, CardContent, Grid, Typography } from '@mui/material';

export default function DashboardPage(): React.JSX.Element {
  const { data: session } = useSession();

  return (
    <Box>
      <Typography gutterBottom variant="h4">
        Dashboard
      </Typography>
      <Typography color="text.secondary" component="p" sx={{ mb: 2 }} variant="body1">
        Welcome back, {session?.user.name}!
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">User Information</Typography>
              </Box>
              <Typography color="text.secondary" variant="body2">
                <strong>Username:</strong> {session?.user.name}
              </Typography>
              <Typography color="text.secondary" variant="body2">
                <strong>Email:</strong> {session?.user.email}
              </Typography>
              <Typography color="text.secondary" variant="body2">
                <strong>Role:</strong> {session?.user.role}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <SecurityIcon sx={{ mr: 1, color: 'success.main' }} />
                <Typography variant="h6">System Status</Typography>
              </Box>
              <Typography color="text.secondary" variant="body2">
                <strong>Status:</strong> Active
              </Typography>
              <Typography color="text.secondary" variant="body2">
                <strong>Database:</strong> Connected
              </Typography>
              <Typography color="text.secondary" variant="body2">
                <strong>Authentication:</strong> Enabled
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
