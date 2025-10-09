import type { AdminNotification } from 'src/services/socket.service';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import CircularProgress from '@mui/material/CircularProgress';

import { useNotifications } from 'src/hooks/use-notifications';

import { fToNow } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function NotificationsPage() {
  const { t } = useTranslation();
  const { notifications, unreadCount, isLoading, markAsRead, markAllAsRead, deleteNotification } =
    useNotifications();

  const [selectedNotification, setSelectedNotification] = useState<AdminNotification | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  const handleViewDetails = (notification: AdminNotification) => {
    setSelectedNotification(notification);
    setDialogOpen(true);
    if (!notification.is_read) {
      markAsRead(notification.id);
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  const handleDelete = (notificationId: string) => {
    deleteNotification(notificationId);
    if (selectedNotification?.id === notificationId) {
      setDialogOpen(false);
      setSelectedNotification(null);
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.is_read;
    if (filter === 'read') return n.is_read;
    return true;
  });

  return (
    <>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={3}>
          <div>
            <Typography variant="h4" sx={{ mb: 1 }}>
              {t('notifications.title')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('notifications.youHaveUnread', { count: unreadCount })}
            </Typography>
          </div>

          {unreadCount > 0 && (
            <Button
              variant="outlined"
              startIcon={<Iconify icon={'eva:checkmark-fill' as any} />}
              onClick={() => markAllAsRead()}
            >
              {t('notifications.markAllAsRead')}
            </Button>
          )}
        </Stack>

        {/* Filter Tabs */}
        <Card sx={{ mb: 3, p: 2 }}>
          <Stack direction="row" spacing={1}>
            <Chip
              label={`${t('notifications.all')} (${notifications.length})`}
              onClick={() => setFilter('all')}
              color={filter === 'all' ? 'primary' : 'default'}
              variant={filter === 'all' ? 'filled' : 'outlined'}
            />
            <Chip
              label={`${t('notifications.unread')} (${notifications.filter((n) => !n.is_read).length})`}
              onClick={() => setFilter('unread')}
              color={filter === 'unread' ? 'primary' : 'default'}
              variant={filter === 'unread' ? 'filled' : 'outlined'}
            />
            <Chip
              label={`${t('notifications.read')} (${notifications.filter((n) => n.is_read).length})`}
              onClick={() => setFilter('read')}
              color={filter === 'read' ? 'primary' : 'default'}
              variant={filter === 'read' ? 'filled' : 'outlined'}
            />
          </Stack>
        </Card>

        {/* Notifications List */}
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={48} />
          </Box>
        ) : filteredNotifications.length === 0 ? (
          <Card sx={{ p: 8, textAlign: 'center' }}>
            <Iconify
              icon={'solar:bell-off-bold-duotone' as any}
              width={64}
              sx={{ mb: 2, color: 'text.disabled', mx: 'auto' }}
            />
            <Typography variant="h6" color="text.secondary">
              {t('notifications.noNotifications')}
            </Typography>
          </Card>
        ) : (
          <Stack spacing={2}>
            {filteredNotifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                onViewDetails={handleViewDetails}
                onMarkAsRead={markAsRead}
                onDelete={handleDelete}
              />
            ))}
          </Stack>
        )}

        {/* Notification Details Dialog */}
        <NotificationDetailsDialog
          notification={selectedNotification}
          open={dialogOpen}
          onClose={handleCloseDialog}
          onDelete={handleDelete}
        />
      </Box>
    </>
  );
}

// ----------------------------------------------------------------------

type NotificationCardProps = {
  notification: AdminNotification;
  onViewDetails: (notification: AdminNotification) => void;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
};

function NotificationCard({
  notification,
  onViewDetails,
  onMarkAsRead,
  onDelete,
}: NotificationCardProps) {
  const getNotificationColor = () => {
    switch (notification.color) {
      case 'success':
        return 'success.main';
      case 'error':
        return 'error.main';
      case 'warning':
        return 'warning.main';
      case 'info':
        return 'info.main';
      default:
        return 'primary.main';
    }
  };

  const getNotificationIcon = () => {
    if (notification.icon) return notification.icon;

    switch (notification.type) {
      case 'announcement_created':
      case 'announcement_updated':
        return 'mdi:bullhorn';
      case 'announcement_deleted':
        return 'mdi:delete';
      case 'user_registered':
        return 'mdi:account-plus';
      case 'story_published':
        return 'mdi:book-open-page-variant';
      case 'system_alert':
        return 'mdi:alert-circle';
      default:
        return 'mdi:bell';
    }
  };

  return (
    <Card
      sx={{
        p: 3,
        cursor: 'pointer',
        transition: 'all 0.2s',
        borderLeft: 4,
        borderColor: notification.is_read ? 'transparent' : getNotificationColor(),
        ...(notification.is_read
          ? { bgcolor: 'transparent', opacity: 0.85 }
          : { bgcolor: 'action.selected' }),
        '&:hover': {
          bgcolor: notification.is_read ? 'action.hover' : 'action.selected',
          opacity: 1,
          borderColor: getNotificationColor(),
          boxShadow: (theme) => theme.shadows[4],
        },
      }}
      onClick={() => onViewDetails(notification)}
    >
      <Stack direction="row" spacing={2} alignItems="flex-start">
        {/* Icon */}
        <Box
          sx={{
            width: 56,
            height: 56,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: getNotificationColor(),
            borderRadius: 2,
            color: 'white',
            boxShadow: (theme) => `0 4px 12px ${theme.palette.action.selected}`,
          }}
        >
          <Iconify icon={getNotificationIcon() as any} width={32} />
        </Box>

        {/* Content */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack direction="row" alignItems="flex-start" justifyContent="space-between" mb={1}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {notification.title}
            </Typography>
            {!notification.is_read && (
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  bgcolor: 'error.main',
                  borderRadius: '50%',
                  ml: 1,
                  animation: 'pulse 2s infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.5 },
                  },
                }}
              />
            )}
          </Stack>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
            {notification.message}
          </Typography>

          {/* Metadata */}
          {notification.metadata && (
            <Stack direction="row" spacing={1} mb={2} flexWrap="wrap">
              {notification.metadata.status && (
                <Chip
                  label={notification.metadata.status}
                  size="small"
                  color={notification.metadata.status === 'active' ? 'success' : 'default'}
                />
              )}
              {notification.metadata.announcementTitle && (
                <Chip
                  label={notification.metadata.announcementTitle}
                  size="small"
                  variant="outlined"
                />
              )}
            </Stack>
          )}

          {/* Footer */}
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography
              variant="caption"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                color: 'text.disabled',
                fontWeight: 500,
              }}
            >
              <Iconify width={14} icon={'solar:clock-circle-outline' as any} />
              {fToNow(notification.created_at)}
            </Typography>

            <Stack direction="row" spacing={1} onClick={(e) => e.stopPropagation()}>
              {!notification.is_read && (
                <IconButton
                  size="small"
                  color="primary"
                  onClick={() => onMarkAsRead(notification.id)}
                  sx={{ '&:hover': { bgcolor: 'primary.lighter' } }}
                >
                  <Iconify icon={'eva:checkmark-circle-2-fill' as any} width={20} />
                </IconButton>
              )}
              <IconButton
                size="small"
                color="error"
                onClick={() => onDelete(notification.id)}
                sx={{ '&:hover': { bgcolor: 'error.lighter' } }}
              >
                <Iconify icon={'eva:trash-2-outline' as any} width={20} />
              </IconButton>
            </Stack>
          </Stack>
        </Box>
      </Stack>
    </Card>
  );
}

// ----------------------------------------------------------------------

type NotificationDetailsDialogProps = {
  notification: AdminNotification | null;
  open: boolean;
  onClose: () => void;
  onDelete: (id: string) => void;
};

function NotificationDetailsDialog({
  notification,
  open,
  onClose,
  onDelete,
}: NotificationDetailsDialogProps) {
  const { t } = useTranslation();

  const handleDelete = () => {
    if (notification) {
      onDelete(notification.id);
    }
  };

  const handleViewAnnouncement = () => {
    if (notification?.link) {
      window.location.href = notification.link;
    }
  };

  if (!notification) return null;

  const getNotificationColor = () => {
    switch (notification.color) {
      case 'success':
        return 'success.main';
      case 'error':
        return 'error.main';
      case 'warning':
        return 'warning.main';
      case 'info':
        return 'info.main';
      default:
        return 'primary.main';
    }
  };

  const getNotificationIcon = () => {
    if (notification.icon) return notification.icon;

    switch (notification.type) {
      case 'announcement_created':
      case 'announcement_updated':
        return 'mdi:bullhorn';
      case 'announcement_deleted':
        return 'mdi:delete';
      case 'user_registered':
        return 'mdi:account-plus';
      case 'story_published':
        return 'mdi:book-open-page-variant';
      case 'system_alert':
        return 'mdi:alert-circle';
      default:
        return 'mdi:bell';
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle
        sx={{
          pb: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Box
          sx={{
            width: 56,
            height: 56,
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: getNotificationColor(),
            borderRadius: 2,
            color: 'white',
            boxShadow: (theme) => `0 4px 12px ${theme.palette.action.selected}`,
          }}
        >
          <Iconify icon={getNotificationIcon() as any} width={32} />
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {notification.title}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: 'text.disabled',
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              mt: 0.5,
            }}
          >
            <Iconify width={14} icon={'solar:clock-circle-outline' as any} />
            {fToNow(notification.created_at)}
          </Typography>
        </Box>

        <IconButton
          onClick={onClose}
          sx={{
            color: 'text.secondary',
            '&:hover': { bgcolor: 'action.hover' },
          }}
        >
          <Iconify icon={'eva:close-fill' as any} />
        </IconButton>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ py: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: 'text.secondary', mb: 1 }}>
            {t('announcements.message')}
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
            {notification.message}
          </Typography>
        </Box>

        {notification.metadata && Object.keys(notification.metadata).length > 0 && (
          <Box
            sx={{
              p: 2,
              bgcolor: 'background.neutral',
              borderRadius: 1.5,
            }}
          >
            <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600 }}>
              {t('notifications.details')}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {Object.entries(notification.metadata).map(([key, value]) => (
                <Box key={key} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', minWidth: 140, fontWeight: 500 }}
                  >
                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                  </Typography>
                  {key === 'status' ? (
                    <Chip
                      label={String(value)}
                      size="small"
                      color={value === 'active' ? 'success' : 'default'}
                      sx={{ fontWeight: 600 }}
                    />
                  ) : (
                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                      {String(value)}
                    </Typography>
                  )}
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </DialogContent>

      <Divider />

      <DialogActions sx={{ p: 2, gap: 1 }}>
        <Button
          variant="outlined"
          color="error"
          startIcon={<Iconify icon={'eva:trash-2-outline' as any} />}
          onClick={handleDelete}
        >
          {t('common.delete')}
        </Button>

        {notification.link && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<Iconify icon={'eva:external-link-fill' as any} />}
            onClick={handleViewAnnouncement}
            sx={{ ml: 'auto' }}
          >
            {t('notifications.viewAnnouncement')}
          </Button>
        )}

        <Button variant="outlined" onClick={onClose}>
          {t('common.cancel')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
