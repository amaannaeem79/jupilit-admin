import type {
  Announcement,
  CreateAnnouncementDto,
  UpdateAnnouncementDto,
} from 'src/types/announcement.types';

import * as yup from 'yup';
import { useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';

import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import Dialog from '@mui/material/Dialog';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import CircularProgress from '@mui/material/CircularProgress';
import FormControlLabel from '@mui/material/FormControlLabel';

import { announcementService } from 'src/services/announcements.service';

import { ImageUpload } from 'src/components/image-upload/image-upload';

import { AnnouncementType, AnnouncementStatus, TargetAudience } from 'src/types/announcement.types';

// ----------------------------------------------------------------------

const schema = yup.object().shape({
  title: yup.string().min(3).max(200).required('Title is required'),
  message: yup.string().min(10).required('Message is required'),
  type: yup.string().oneOf(Object.values(AnnouncementType)),
  target_audience: yup.string().oneOf(Object.values(TargetAudience)),
  status: yup.string().oneOf(Object.values(AnnouncementStatus)),
  scheduled_at: yup.string().nullable(),
  expires_at: yup.string().nullable(),
  image_url: yup.string().url().nullable(),
  action_url: yup.string().url().nullable(),
  action_text: yup.string().nullable(),
  priority: yup.number().min(0).max(100),
  is_sticky: yup.boolean(),
});

// ----------------------------------------------------------------------

type AnnouncementFormDialogProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateAnnouncementDto | UpdateAnnouncementDto) => Promise<void>;
  announcement?: Announcement | null;
  loading?: boolean;
};

export function AnnouncementFormDialog({
  open,
  onClose,
  onSubmit,
  announcement,
  loading = false,
}: AnnouncementFormDialogProps) {
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Helper function to format date for datetime-local input
  const formatDateForInput = (dateString: string | null | undefined): string | undefined => {
    if (!dateString) return undefined;
    try {
      // Parse the ISO date string and format it for datetime-local input (YYYY-MM-DDTHH:mm)
      const date = new Date(dateString);
      if (Number.isNaN(date.getTime())) return undefined;

      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');

      return `${year}-${month}-${day}T${hours}:${minutes}`;
    } catch {
      return undefined;
    }
  };

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      title: '',
      message: '',
      type: AnnouncementType.INFO,
      target_audience: TargetAudience.ALL,
      status: AnnouncementStatus.ACTIVE,
      priority: 0,
      is_sticky: false,
    },
  });

  useEffect(() => {
    if (announcement) {
      setImageUrl(announcement.image_url || '');
      setSelectedFile(null);
      reset({
        title: announcement.title,
        message: announcement.message,
        type: announcement.type,
        target_audience: announcement.target_audience,
        status: announcement.status,
        scheduled_at: formatDateForInput(announcement.scheduled_at),
        expires_at: formatDateForInput(announcement.expires_at),
        image_url: announcement.image_url || undefined,
        action_url: announcement.action_url || undefined,
        action_text: announcement.action_text || undefined,
        priority: announcement.priority,
        is_sticky: announcement.is_sticky,
      } as any);
    } else {
      setImageUrl('');
      setSelectedFile(null);
      reset({
        title: '',
        message: '',
        type: AnnouncementType.INFO,
        target_audience: TargetAudience.ALL,
        status: AnnouncementStatus.ACTIVE,
        priority: 0,
        is_sticky: false,
      });
    }
  }, [announcement, reset]);

  const onSubmitForm = async (data: any) => {
    try {
      setError(null);

      let finalImageUrl = imageUrl;

      // If editing and we have a new file selected, upload it first
      if (announcement?.id && selectedFile) {
        try {
          const uploadResult = await announcementService.uploadImage(announcement.id, selectedFile);
          finalImageUrl = uploadResult.image_url;
        } catch (uploadError) {
          console.error('Failed to upload image:', uploadError);
          throw new Error('Failed to upload image. Please try again.');
        }
      }

      // Include the image URL in submit data
      const submitData = {
        ...data,
        image_url: finalImageUrl || data.image_url || null,
      };
      const result = await onSubmit(submitData);

      // If we have a selected file and this is a new announcement, upload the image
      if (selectedFile && !announcement?.id && result) {
        try {
          await announcementService.uploadImage((result as any).id, selectedFile);
          // Image uploaded successfully
        } catch (uploadError) {
          console.error('Failed to upload image after creation:', uploadError);
          // Don't throw - announcement was created successfully
        }
      }

      onClose();
    } catch (err: any) {
      setError(err.message || 'An error occurred while saving the announcement');
    }
  };

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    // Create preview URL for immediate display
    const previewUrl = URL.createObjectURL(file);
    setImageUrl(previewUrl);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{announcement ? 'Edit Announcement' : 'Create Announcement'}</DialogTitle>

      <form onSubmit={handleSubmit(onSubmitForm)}>
        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Stack spacing={2}>
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Title"
                  fullWidth
                  error={!!errors.title}
                  helperText={errors.title?.message}
                />
              )}
            />

            <Controller
              name="message"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Message"
                  fullWidth
                  multiline
                  rows={4}
                  error={!!errors.message}
                  helperText={errors.message?.message}
                />
              )}
            />

            <Stack direction="row" spacing={2}>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.type}>
                    <InputLabel>Type</InputLabel>
                    <Select {...field} label="Type">
                      {Object.values(AnnouncementType).map((type) => (
                        <MenuItem key={type} value={type}>
                          {type.toUpperCase()}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />

              <Controller
                name="target_audience"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.target_audience}>
                    <InputLabel>Target Audience</InputLabel>
                    <Select {...field} label="Target Audience">
                      {Object.values(TargetAudience).map((audience) => (
                        <MenuItem key={audience} value={audience}>
                          {audience === 'all' ? 'All Users' : audience.toUpperCase()}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />
            </Stack>

            <Stack direction="row" spacing={2}>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.status}>
                    <InputLabel>Status</InputLabel>
                    <Select {...field} label="Status">
                      {Object.values(AnnouncementStatus).map((status) => (
                        <MenuItem key={status} value={status}>
                          {status.toUpperCase()}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />

              <Controller
                name="priority"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Priority"
                    type="number"
                    fullWidth
                    error={!!errors.priority}
                    helperText={errors.priority?.message || 'Higher priority shows first (0-100)'}
                  />
                )}
              />
            </Stack>

            <Stack direction="row" spacing={2}>
              <Controller
                name={'scheduled_at' as any}
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Scheduled At"
                    type="datetime-local"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    error={!!(errors as any).scheduled_at}
                    helperText={(errors as any).scheduled_at?.message}
                  />
                )}
              />

              <Controller
                name={'expires_at' as any}
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Expires At"
                    type="datetime-local"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    error={!!(errors as any).expires_at}
                    helperText={(errors as any).expires_at?.message}
                  />
                )}
              />
            </Stack>

            <ImageUpload
              value={imageUrl}
              onChange={setImageUrl}
              onFileSelect={handleFileSelect}
              label="Announcement Image"
              helperText="Select an image - it will be uploaded when you save"
              showPreview
              previewSize={300}
            />

            <Stack direction="row" spacing={2}>
              <Controller
                name={'action_url' as any}
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Action URL (Optional)"
                    fullWidth
                    error={!!(errors as any).action_url}
                    helperText={(errors as any).action_url?.message}
                  />
                )}
              />

              <Controller
                name={'action_text' as any}
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Action Text (Optional)"
                    fullWidth
                    error={!!(errors as any).action_text}
                    helperText={(errors as any).action_text?.message}
                  />
                )}
              />
            </Stack>

            <Controller
              name="is_sticky"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={<Switch {...field} checked={field.value} />}
                  label="Sticky (Pin to top)"
                />
              )}
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting || loading}>
            {isSubmitting || loading ? (
              <CircularProgress size={24} />
            ) : announcement ? (
              'Update'
            ) : (
              'Create'
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
