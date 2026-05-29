import type { Announcement } from 'src/types/announcement.types';

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { fDate } from 'src/utils/format-time';

import { announcementService } from 'src/services/announcements.service';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function AnnouncementDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnnouncement = async () => {
      if (!id) return;

      try {
        setIsLoading(true);
        setError(null);
        const data = await announcementService.getById(id);
        setAnnouncement(data);
      } catch (err: any) {
        console.error('Error fetching announcement:', err);
        setError(err.message || 'Failed to load announcement');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnnouncement();
  }, [id]);

  const handleBack = () => {
    navigate('/admin/announcements');
  };

  if (isLoading) {
    return (
      <Box sx={{ maxWidth: 900, mx: 'auto' }}>
        <Stack spacing={3}>
          <Skeleton variant="text" width={200} height={40} />
          <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 2 }} />
        </Stack>
      </Box>
    );
  }

  if (error || !announcement) {
    return (
      <Box sx={{ maxWidth: 900, mx: 'auto', textAlign: 'center', py: 8 }}>
        <Iconify
          icon={'solar:file-corrupted-bold-duotone' as any}
          width={80}
          sx={{ mb: 3, color: 'error.main', mx: 'auto' }}
        />
        <Typography variant="h4" sx={{ mb: 2 }}>
          {t('404.title')}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          {error || t('404.description')}
        </Typography>
        <Button variant="contained" onClick={handleBack}>
          {t('announcements.backToList')}
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto' }}>
      {/* Header */}
      <Stack direction="row" alignItems="center" spacing={2} mb={3}>
        <IconButton onClick={handleBack} sx={{ '&:hover': { bgcolor: 'action.hover' } }}>
          <Iconify icon={'eva:arrow-back-fill' as any} />
        </IconButton>
        <Typography variant="h4">{t('announcements.announcementDetails')}</Typography>
      </Stack>

      {/* Main Content Card */}
      <Card sx={{ p: 4 }}>
        {/* Title */}
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" mb={3}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h3" sx={{ mb: 2, fontWeight: 700 }}>
              {announcement.title}
            </Typography>

            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
              <Chip
                label={announcement.status}
                color={announcement.status === 'active' ? 'success' : 'default'}
                size="medium"
                sx={{ fontWeight: 600, textTransform: 'capitalize' }}
              />
              <Chip
                label={`${t('announcements.priority')}: ${announcement.priority}`}
                color={
                  announcement.priority >= 8
                    ? 'error'
                    : announcement.priority >= 5
                      ? 'warning'
                      : 'default'
                }
                size="medium"
                sx={{ fontWeight: 600 }}
              />
            </Stack>
          </Box>
        </Stack>

        {/* Metadata */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{
            p: 2,
            mb: 4,
            bgcolor: 'background.neutral',
            borderRadius: 1.5,
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
              {t('announcements.createdDate')}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              <Iconify icon={'solar:calendar-bold-duotone' as any} width={16} sx={{ mr: 0.5 }} />
              {fDate(announcement.created_at)}
            </Typography>
          </Box>

          {announcement.scheduled_at && (
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: 'block', mb: 0.5 }}
              >
                {t('announcements.scheduledDate')}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                <Iconify
                  icon={'solar:clock-circle-bold-duotone' as any}
                  width={16}
                  sx={{ mr: 0.5 }}
                />
                {fDate(announcement.scheduled_at)}
              </Typography>
            </Box>
          )}

          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
              {t('announcements.lastUpdated')}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              <Iconify icon={'solar:refresh-bold-duotone' as any} width={16} sx={{ mr: 0.5 }} />
              {fDate(announcement.updated_at)}
            </Typography>
          </Box>
        </Stack>

        {/* Content */}
        <Box>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            {t('announcements.message')}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              lineHeight: 1.8,
              color: 'text.secondary',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {announcement.message}
          </Typography>
        </Box>

        {/* Actions */}
        <Stack direction="row" spacing={2} mt={4} justifyContent="flex-end">
          <Button variant="outlined" onClick={handleBack}>
            {t('announcements.backToList')}
          </Button>
          <Button
            variant="contained"
            startIcon={<Iconify icon={'solar:pen-bold' as any} />}
            onClick={() => navigate(`/admin/announcements?edit=${announcement.id}`)}
          >
            {t('announcements.editAnnouncement')}
          </Button>
        </Stack>
      </Card>
    </Box>
  );
}
