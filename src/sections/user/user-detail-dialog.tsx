import type { User, UserStatus } from 'src/types/user.types';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import CircularProgress from '@mui/material/CircularProgress';

import { usersService } from 'src/services/users.service';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

interface UserDetailDialogProps {
  open: boolean;
  onClose: () => void;
  userId: string | null;
}

export function UserDetailDialog({ open, onClose, userId }: UserDetailDialogProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (open && userId) {
      fetchUserDetails();
    }
  }, [open, userId]);

  const fetchUserDetails = async () => {
    if (!userId) return;

    setLoading(true);
    setError('');
    try {
      const response = await usersService.getUserById(userId);
      if (response) {
        setUser(response);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load user details');
      console.error('Error fetching user details:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: UserStatus) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'warning';
      case 'suspended':
        return 'error';
      default:
        return 'default';
    }
  };

  const formatDate = (date: Date | string) => {
    const dateObj = date instanceof Date ? date : new Date(date);
    return dateObj.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const InfoRow = ({ label, value, icon }: { label: string; value: any; icon?: string }) => (
    <Stack direction="row" alignItems="center" spacing={2}>
      {icon && (
        <Box sx={{ color: 'text.secondary' }}>
          <Iconify icon={icon as any} width={20} />
        </Box>
      )}
      <Box sx={{ flex: 1 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {label}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {value || '-'}
        </Typography>
      </Box>
    </Stack>
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Iconify icon={'solar:user-bold' as any} width={24} />
          <Typography variant="h6">User Details</Typography>
        </Stack>
      </DialogTitle>

      <DialogContent dividers>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Box sx={{ py: 5, textAlign: 'center' }}>
            <Typography color="error">{error}</Typography>
          </Box>
        ) : user ? (
          <Stack spacing={3}>
            {/* Profile Section */}
            <Box sx={{ textAlign: 'center', py: 2 }}>
              <Avatar
                alt={user.name}
                src={user.avatar || undefined}
                sx={{ width: 96, height: 96, mx: 'auto', mb: 2 }}
              />
              <Typography variant="h5" sx={{ mb: 0.5 }}>
                {user.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                {user.email}
              </Typography>
              <Stack direction="row" spacing={1} justifyContent="center">
                <Chip label={user.role} size="small" color="primary" variant="outlined" />
                <Label color={getStatusColor(user.status)}>{user.status}</Label>
                <Chip
                  label={user.source}
                  size="small"
                  color={user.source === 'admin' ? 'secondary' : 'default'}
                />
              </Stack>
            </Box>

            <Divider />

            {/* Basic Information */}
            <Box>
              <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                Basic Information
              </Typography>
              <Stack spacing={2}>
                <Stack direction="row" spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Age"
                      value={user.age ? `${user.age} years` : '-'}
                      icon="solar:calendar-bold"
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Age Group"
                      value={user.age_group}
                      icon="solar:users-group-rounded-bold"
                    />
                  </Box>
                </Stack>
                <Stack direction="row" spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Email Verified"
                      value={user.email_verified ? 'Yes' : 'No'}
                      icon="solar:shield-check-bold"
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Verified At"
                      value={user.email_verified_at ? formatDate(user.email_verified_at) : '-'}
                      icon="solar:calendar-mark-bold"
                    />
                  </Box>
                </Stack>
              </Stack>
            </Box>

            <Divider />

            {/* Subscription Information */}
            <Box>
              <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                Subscription
              </Typography>
              <Stack spacing={2}>
                <Stack direction="row" spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Type"
                      value={
                        <Chip
                          label={user.subscription_type}
                          size="small"
                          color={user.subscription_type === 'premium' ? 'warning' : 'default'}
                        />
                      }
                      icon="solar:star-bold"
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Expires At"
                      value={
                        user.subscription_expires_at
                          ? formatDate(user.subscription_expires_at)
                          : 'Never'
                      }
                      icon="solar:clock-circle-bold"
                    />
                  </Box>
                </Stack>
              </Stack>
            </Box>

            <Divider />

            {/* Activity Statistics */}
            <Box>
              <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                Activity & Engagement
              </Typography>
              <Stack spacing={2}>
                <Stack direction="row" spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow label="Points" value={user.points} icon="solar:star-ring-bold" />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Streak Days"
                      value={user.current_streak}
                      icon="solar:fire-bold"
                    />
                  </Box>
                </Stack>
                <Stack direction="row" spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Stories Read"
                      value={user.stories_read}
                      icon="solar:book-2-bold"
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Time Spent"
                      value={`${user.time_spent_reading} min`}
                      icon="solar:clock-circle-bold"
                    />
                  </Box>
                </Stack>
                <Stack direction="row" spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Games Played"
                      value={user.games_played}
                      icon="solar:gameboy-bold"
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Login Count"
                      value={user.total_logins}
                      icon="solar:login-3-bold"
                    />
                  </Box>
                </Stack>
                <Stack direction="row" spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Last Reading"
                      value={user.last_reading_at ? formatDate(user.last_reading_at) : 'Never'}
                      icon="solar:book-bookmark-bold"
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Last Login"
                      value={user.last_login_at ? formatDate(user.last_login_at) : 'Never'}
                      icon="solar:login-2-bold"
                    />
                  </Box>
                </Stack>
              </Stack>
            </Box>

            <Divider />

            {/* Timestamps */}
            <Box>
              <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                Timeline
              </Typography>
              <Stack spacing={2}>
                <Stack direction="row" spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Created At"
                      value={formatDate(user.created_at)}
                      icon="solar:add-circle-bold"
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow
                      label="Updated At"
                      value={formatDate(user.updated_at)}
                      icon="solar:pen-new-square-bold"
                    />
                  </Box>
                </Stack>
                {user.deleted_at && (
                  <InfoRow
                    label="Deleted At"
                    value={formatDate(user.deleted_at)}
                    icon="solar:trash-bin-trash-bold"
                  />
                )}
              </Stack>
            </Box>
          </Stack>
        ) : null}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="outlined">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
