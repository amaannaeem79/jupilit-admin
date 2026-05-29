import type { IconButtonProps } from '@mui/material/IconButton';
import type { AdminNotification } from 'src/services/socket.service';

import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DialogTitle from '@mui/material/DialogTitle';
import ListItemText from '@mui/material/ListItemText';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import ListItemButton from '@mui/material/ListItemButton';
import CircularProgress from '@mui/material/CircularProgress';

import { useNotifications } from 'src/hooks/use-notifications';

import { fToNow } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

// ----------------------------------------------------------------------

export type NotificationsPopoverProps = IconButtonProps;

export function NotificationsPopover({ sx, ...other }: NotificationsPopoverProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { notifications, unreadCount, isLoading, markAsRead, markAllAsRead, deleteNotification } =
    useNotifications();

  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);
  const [selectedNotification, setSelectedNotification] = useState<AdminNotification | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const handleViewAll = useCallback(() => {
    navigate('/admin/notifications');
    setOpenPopover(null);
  }, [navigate]);

  const handleMarkAllAsRead = useCallback(() => {
    markAllAsRead();
  }, [markAllAsRead]);

  const handleMarkAsRead = useCallback(
    (notificationId: string) => {
      markAsRead(notificationId);
    },
    [markAsRead]
  );

  const handleDelete = useCallback(
    (notificationId: string, event: React.MouseEvent) => {
      event.stopPropagation();
      deleteNotification(notificationId);
      if (selectedNotification?.id === notificationId) {
        setDialogOpen(false);
        setSelectedNotification(null);
      }
    },
    [deleteNotification, selectedNotification]
  );

  const handleViewDetails = useCallback(
    (notification: AdminNotification) => {
      setSelectedNotification(notification);
      setDialogOpen(true);
      if (!notification.is_read) {
        markAsRead(notification.id);
      }
    },
    [markAsRead]
  );

  const handleCloseDialog = useCallback(() => {
    setDialogOpen(false);
  }, []);

  // Split notifications into unread and read
  const unreadNotifications = notifications.filter((n) => !n.is_read);
  const readNotifications = notifications.filter((n) => n.is_read);

  return (
    <>
      <IconButton
        color={openPopover ? 'primary' : 'default'}
        onClick={handleOpenPopover}
        sx={sx}
        {...other}
      >
        <Badge badgeContent={unreadCount} color="error">
          <Iconify width={24} icon="solar:bell-bing-bold-duotone" />
        </Badge>
      </IconButton>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: {
              width: 360,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            },
          },
        }}
      >
        <Box
          sx={{
            py: 2,
            pl: 2.5,
            pr: 1.5,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle1">{t('notifications.title')}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {t('notifications.youHaveUnread', { count: unreadCount })}
            </Typography>
          </Box>

          {unreadCount > 0 && (
            <Tooltip title={t('notifications.markAllAsRead')}>
              <IconButton color="primary" onClick={handleMarkAllAsRead}>
                <Iconify icon="eva:done-all-fill" />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Scrollbar fillContent sx={{ minHeight: 240, maxHeight: { xs: 360, sm: 'none' } }}>
          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
              <CircularProgress size={40} />
            </Box>
          ) : notifications.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 3 }}>
              <Typography variant="body2" color="text.secondary">
                {t('notifications.noNotifications')}
              </Typography>
            </Box>
          ) : (
            <>
              {unreadNotifications.length > 0 && (
                <List disablePadding>
                  <ListItemButton
                    sx={{
                      py: 0.5,
                      px: 2.5,
                      typography: 'overline',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'primary.main',
                      bgcolor: 'primary.lighter',
                    }}
                    disableRipple
                  >
                    {t('notifications.new')} ({unreadNotifications.length})
                  </ListItemButton>
                  {unreadNotifications.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onViewDetails={handleViewDetails}
                      onMarkAsRead={handleMarkAsRead}
                      onDelete={handleDelete}
                    />
                  ))}
                </List>
              )}

              {readNotifications.length > 0 && (
                <List disablePadding>
                  <ListItemButton
                    sx={{
                      py: 0.5,
                      px: 2.5,
                      typography: 'overline',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'text.secondary',
                      bgcolor: 'background.neutral',
                    }}
                    disableRipple
                  >
                    {t('notifications.earlier')} ({readNotifications.length})
                  </ListItemButton>
                  {readNotifications.slice(0, 5).map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onViewDetails={handleViewDetails}
                      onMarkAsRead={handleMarkAsRead}
                      onDelete={handleDelete}
                    />
                  ))}
                </List>
              )}
            </>
          )}
        </Scrollbar>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Box sx={{ p: 1 }}>
          <Button fullWidth disableRipple color="inherit" onClick={handleViewAll}>
            {t('notifications.viewAll')}
          </Button>
        </Box>
      </Popover>

      {/* Notification Details Dialog */}
      <NotificationDetailsDialog
        notification={selectedNotification}
        open={dialogOpen}
        onClose={handleCloseDialog}
        onDelete={handleDelete}
      />
    </>
  );
}

// ----------------------------------------------------------------------

type NotificationItemProps = {
  notification: AdminNotification;
  onViewDetails: (notification: AdminNotification) => void;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string, event: React.MouseEvent) => void;
};

function NotificationItem({
  notification,
  onViewDetails,
  onMarkAsRead,
  onDelete,
}: NotificationItemProps) {
  const handleMarkAsRead = useCallback(
    (event: React.MouseEvent) => {
      event.stopPropagation();
      if (!notification.is_read) {
        onMarkAsRead(notification.id);
      }
    },
    [notification.id, notification.is_read, onMarkAsRead]
  );

  const handleViewDetails = useCallback(() => {
    onViewDetails(notification);
  }, [notification, onViewDetails]);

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
    if (notification.icon) {
      return notification.icon;
    }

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
    <ListItemButton
      onClick={handleViewDetails}
      sx={{
        py: 1.5,
        px: 2.5,
        alignItems: 'flex-start',
        gap: 2,
        transition: 'all 0.2s',
        borderLeft: 3,
        borderColor: notification.is_read ? 'transparent' : getNotificationColor(),
        ...(notification.is_read
          ? {
              bgcolor: 'transparent',
              opacity: 0.7,
            }
          : {
              bgcolor: 'action.selected',
            }),
        '&:hover': {
          bgcolor: notification.is_read ? 'action.hover' : 'action.selected',
          opacity: 1,
          borderColor: getNotificationColor(),
        },
      }}
    >
      {/* Icon */}
      <Box
        sx={{
          width: 48,
          height: 48,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: getNotificationColor(),
          borderRadius: 2,
          color: 'white',
          boxShadow: (theme) => `0 2px 8px ${theme.palette.action.selected}`,
        }}
      >
        <Iconify icon={getNotificationIcon() as any} width={28} />
      </Box>

      {/* Content */}
      <ListItemText
        primary={
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 0.5 }}>
            <Typography variant="subtitle2" sx={{ flex: 1, fontWeight: 600 }}>
              {notification.title}
            </Typography>
            {!notification.is_read && (
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  bgcolor: 'error.main',
                  borderRadius: '50%',
                  mt: 0.5,
                  animation: 'pulse 2s infinite',
                  '@keyframes pulse': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.5 },
                  },
                }}
              />
            )}
          </Box>
        }
        secondary={
          <>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                mb: 0.5,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                lineHeight: 1.5,
              }}
            >
              {notification.message}
            </Typography>

            <Box
              sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1 }}
            >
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
                <Iconify width={14} icon="solar:clock-circle-outline" />
                {fToNow(notification.created_at)}
              </Typography>

              <Box sx={{ display: 'flex', gap: 0.5 }}>
                {!notification.is_read && (
                  <Tooltip title="Mark as read">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={handleMarkAsRead}
                      sx={{
                        width: 28,
                        height: 28,
                        '&:hover': { bgcolor: 'primary.lighter' },
                      }}
                    >
                      <Iconify icon={'eva:checkmark-circle-2-fill' as any} width={18} />
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title="Delete">
                  <IconButton
                    size="small"
                    color="error"
                    onClick={(e) => onDelete(notification.id, e)}
                    sx={{
                      width: 28,
                      height: 28,
                      '&:hover': { bgcolor: 'error.lighter' },
                    }}
                  >
                    <Iconify icon={'eva:trash-2-outline' as any} width={18} />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>
          </>
        }
      />
    </ListItemButton>
  );
}

// ----------------------------------------------------------------------

type NotificationDetailsDialogProps = {
  notification: AdminNotification | null;
  open: boolean;
  onClose: () => void;
  onDelete: (id: string, event: React.MouseEvent) => void;
};

function NotificationDetailsDialog({
  notification,
  open,
  onClose,
  onDelete,
}: NotificationDetailsDialogProps) {
  const handleDelete = useCallback(
    (event: React.MouseEvent) => {
      if (notification) {
        onDelete(notification.id, event);
      }
    },
    [notification, onDelete]
  );

  const handleViewAnnouncement = useCallback(() => {
    if (notification?.link) {
      window.location.href = notification.link;
    }
  }, [notification]);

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
    if (notification.icon) {
      return notification.icon;
    }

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
          overflow: 'visible',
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
            <Iconify width={14} icon="solar:clock-circle-outline" />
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
            Message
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
              Details
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {Object.entries(notification.metadata).map(([key, value]) => (
                <Box
                  key={key}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      minWidth: 140,
                      fontWeight: 500,
                    }}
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
          Delete
        </Button>

        {notification.link && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<Iconify icon={'eva:external-link-fill' as any} />}
            onClick={handleViewAnnouncement}
            sx={{ ml: 'auto' }}
          >
            View Announcement
          </Button>
        )}

        <Button variant="outlined" onClick={onClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
