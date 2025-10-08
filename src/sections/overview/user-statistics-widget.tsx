import type { UserStatistics } from 'src/types/user.types';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

import { usersService } from 'src/services/users.service';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type StatItemProps = {
  title: string;
  value: number;
  icon: string;
  color: string;
};

function StatItem({ title, value, icon, color }: StatItemProps) {
  return (
    <Stack direction="row" alignItems="center" spacing={2}>
      <Box
        sx={{
          width: 48,
          height: 48,
          display: 'flex',
          borderRadius: 1.5,
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: `${color}.lighter`,
          color: `${color}.main`,
        }}
      >
        <Iconify icon={icon as any} width={24} />
      </Box>

      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle2" sx={{ color: 'text.secondary' }}>
          {title}
        </Typography>
        <Typography variant="h6">{value.toLocaleString()}</Typography>
      </Box>
    </Stack>
  );
}

// ----------------------------------------------------------------------

export function UserStatisticsWidget() {
  const [stats, setStats] = useState<UserStatistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await usersService.getUserStatistics();
        if (response) {
          setStats(response);
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load statistics');
        console.error('Error fetching user statistics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <Card>
        <CardHeader title="User Statistics" />
        <Box sx={{ p: 3, display: 'flex', justifyContent: 'center' }}>
          <CircularProgress />
        </Box>
      </Card>
    );
  }

  if (error || !stats) {
    return (
      <Card>
        <CardHeader title="User Statistics" />
        <Box sx={{ p: 3 }}>
          <Typography color="error" align="center">
            {error || 'No data available'}
          </Typography>
        </Box>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader title="User Statistics" subheader="Overview of all users" />

      <Stack spacing={3} sx={{ p: 3 }}>
        <StatItem
          title="Total Users"
          value={stats.totalUsers || 0}
          icon="solar:users-group-rounded-bold"
          color="primary"
        />

        <StatItem
          title="Active Users"
          value={stats.activeUsers || 0}
          icon="solar:check-circle-bold"
          color="success"
        />

        <StatItem
          title="Premium Users"
          value={stats.premiumUsers || 0}
          icon="solar:star-bold"
          color="warning"
        />

        <StatItem
          title="New This Month"
          value={stats.newUsersThisMonth || 0}
          icon="solar:user-plus-bold"
          color="info"
        />

        <Box sx={{ pt: 2, borderTop: '1px dashed', borderColor: 'divider' }}>
          <Typography variant="subtitle2" sx={{ mb: 2, color: 'text.secondary' }}>
            By Age Group
          </Typography>
          <Stack spacing={1.5}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2">7-8 years</Typography>
              <Typography variant="subtitle2">{stats.byAgeGroup?.['7-8'] || 0}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2">9-12 years</Typography>
              <Typography variant="subtitle2">{stats.byAgeGroup?.['9-12'] || 0}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2">13-15 years</Typography>
              <Typography variant="subtitle2">{stats.byAgeGroup?.['13-15'] || 0}</Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ pt: 2, borderTop: '1px dashed', borderColor: 'divider' }}>
          <Typography variant="subtitle2" sx={{ mb: 2, color: 'text.secondary' }}>
            User Source
          </Typography>
          <Stack spacing={1.5}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2">Admin Created</Typography>
              <Typography variant="subtitle2">{stats.adminUsers || 0}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2">App Registered</Typography>
              <Typography variant="subtitle2">{stats.appUsers || 0}</Typography>
            </Box>
          </Stack>
        </Box>
      </Stack>
    </Card>
  );
}
