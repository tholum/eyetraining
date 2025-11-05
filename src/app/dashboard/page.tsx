"use client";

import { useSession } from "next-auth/react";
import { Box, Typography, Paper, Grid, Card, CardContent } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import SecurityIcon from "@mui/icons-material/Security";

export default function DashboardPage() {
  const { data: session } = useSession();

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Welcome back, {session?.user?.name}!
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <PersonIcon sx={{ mr: 1, color: "primary.main" }} />
                <Typography variant="h6">User Information</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                <strong>Username:</strong> {session?.user?.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Email:</strong> {session?.user?.email}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Role:</strong> {session?.user?.role}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <SecurityIcon sx={{ mr: 1, color: "success.main" }} />
                <Typography variant="h6">System Status</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                <strong>Status:</strong> Active
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Database:</strong> Connected
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Authentication:</strong> Enabled
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
