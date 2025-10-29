import { toast } from 'react-hot-toast';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import { Save, ArrowBack } from '@mui/icons-material';
import {
  Box,
  Card,
  Stack,
  Paper,
  Avatar,
  Button,
  Select,
  Switch,
  MenuItem,
  TextField,
  CardHeader,
  InputLabel,
  Typography,
  CardContent,
  FormControl,
  FormControlLabel,
} from '@mui/material';

import { AchievementType } from '../../types/achievement.types';
import { achievementsService } from '../../services/achievements.service';

import type { CreateAchievementRequest } from '../../types/achievement.types';

export default function AchievementFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CreateAchievementRequest>({
    type: AchievementType.STREAK,
    title: '',
    description: '',
    threshold: 1,
    locked_badge_url: '',
    unlocked_badge_url: '',
    display_order: 0,
    points_reward: 0,
    is_active: true,
  });

  const [lockedBadgeFile, setLockedBadgeFile] = useState<File | null>(null);
  const [unlockedBadgeFile, setUnlockedBadgeFile] = useState<File | null>(null);
  const [lockedBadgePreview, setLockedBadgePreview] = useState<string>('');
  const [unlockedBadgePreview, setUnlockedBadgePreview] = useState<string>('');

  useEffect(() => {
    if (isEdit && id) {
      fetchAchievement(id);
    }
  }, [isEdit, id]);

  const fetchAchievement = async (achievementId: string) => {
    try {
      setLoading(true);
      const achievement = await achievementsService.getAchievementById(achievementId);
      setFormData({
        type: achievement.type,
        title: achievement.title,
        description: achievement.description,
        threshold: achievement.threshold,
        locked_badge_url: achievement.locked_badge_url,
        unlocked_badge_url: achievement.unlocked_badge_url,
        display_order: achievement.display_order,
        points_reward: achievement.points_reward,
        is_active: achievement.is_active,
      });
      setLockedBadgePreview(achievement.locked_badge_url || '');
      setUnlockedBadgePreview(achievement.unlocked_badge_url || '');
    } catch (error) {
      toast.error('Failed to load achievement');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof CreateAchievementRequest, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLockedBadgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLockedBadgeFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLockedBadgePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUnlockedBadgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUnlockedBadgeFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setUnlockedBadgePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      let achievementId = id;

      // Create or update achievement first (without images)
      if (isEdit && id) {
        await achievementsService.updateAchievement(id, formData);
      } else {
        const created = await achievementsService.createAchievement(formData);
        achievementId = created.id;
      }

      // Upload badge images to S3 if new files selected
      if (lockedBadgeFile && achievementId) {
        toast.loading('Uploading locked badge...', { id: 'locked-upload' });
        const result = await achievementsService.uploadLockedBadge(achievementId, lockedBadgeFile);
        toast.success('Locked badge uploaded', { id: 'locked-upload' });

        // Update the achievement with the signed URL
        await achievementsService.updateAchievement(achievementId, {
          locked_badge_url: result.signedUrl,
        });
      }

      if (unlockedBadgeFile && achievementId) {
        toast.loading('Uploading unlocked badge...', { id: 'unlocked-upload' });
        const result = await achievementsService.uploadUnlockedBadge(
          achievementId,
          unlockedBadgeFile
        );
        toast.success('Unlocked badge uploaded', { id: 'unlocked-upload' });

        // Update the achievement with the signed URL
        await achievementsService.updateAchievement(achievementId, {
          unlocked_badge_url: result.signedUrl,
        });
      }

      toast.success(
        isEdit ? 'Achievement updated successfully' : 'Achievement created successfully'
      );
      navigate('/achievements');
    } catch (error) {
      toast.error(isEdit ? 'Failed to update achievement' : 'Failed to create achievement');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getThresholdHelperText = () => {
    switch (formData.type) {
      case AchievementType.STREAK:
        return 'Number of consecutive days';
      case AchievementType.STORIES:
        return 'Total number of stories completed';
      case AchievementType.HOURS:
        return 'Total reading hours';
      default:
        return '';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Card>
        <CardHeader
          title={
            <Box display="flex" alignItems="center" gap={2}>
              <Button
                startIcon={<ArrowBack />}
                onClick={() => navigate('/achievements')}
                variant="outlined"
              >
                Back
              </Button>
              <Typography variant="h4">
                {isEdit ? 'Edit Achievement' : 'Create Achievement'}
              </Typography>
            </Box>
          }
        />
        <CardContent>
          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              {/* Type */}
              <Box>
                <FormControl fullWidth required>
                  <InputLabel>Achievement Type</InputLabel>
                  <Select
                    value={formData.type}
                    label="Achievement Type"
                    onChange={(e) => handleInputChange('type', e.target.value as AchievementType)}
                  >
                    <MenuItem value={AchievementType.STREAK}>Daily Streak (Hari)</MenuItem>
                    <MenuItem value={AchievementType.STORIES}>Stories Completed (Cerita)</MenuItem>
                    <MenuItem value={AchievementType.HOURS}>Reading Hours (Jam)</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              {/* Threshold */}
              <Box>
                <TextField
                  fullWidth
                  required
                  type="number"
                  label="Threshold"
                  value={formData.threshold}
                  onChange={(e) => handleInputChange('threshold', parseInt(e.target.value))}
                  helperText={getThresholdHelperText()}
                  inputProps={{ min: 1 }}
                />
              </Box>

              {/* Title */}
              <Box>
                <TextField
                  fullWidth
                  required
                  label="Title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., 7 Hari Berturut-turut"
                />
              </Box>

              {/* Description */}
              <Box>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Optional achievement description"
                />
              </Box>

              {/* Display Order */}
              <Box>
                <TextField
                  fullWidth
                  type="number"
                  label="Display Order"
                  value={formData.display_order}
                  onChange={(e) => handleInputChange('display_order', parseInt(e.target.value))}
                  helperText="Order in which achievement appears in UI (0-4 for 5 levels)"
                  inputProps={{ min: 0 }}
                />
              </Box>

              {/* Points Reward */}
              <Box>
                <TextField
                  fullWidth
                  type="number"
                  label="Points Reward"
                  value={formData.points_reward}
                  onChange={(e) => handleInputChange('points_reward', parseInt(e.target.value))}
                  helperText="Points awarded when unlocked"
                  inputProps={{ min: 0 }}
                />
              </Box>

              {/* Locked Badge */}
              <Box>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Locked Badge (Grayscale)
                  </Typography>
                  <Button variant="outlined" component="label" fullWidth sx={{ mb: 2 }}>
                    Upload Locked Badge
                    <input type="file" accept="image/*" hidden onChange={handleLockedBadgeChange} />
                  </Button>
                  {lockedBadgePreview && (
                    <Box display="flex" justifyContent="center">
                      <Avatar
                        src={lockedBadgePreview}
                        alt="Locked Badge"
                        sx={{ width: 100, height: 100 }}
                      />
                    </Box>
                  )}
                </Paper>
              </Box>

              {/* Unlocked Badge */}
              <Box>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Unlocked Badge (Colored)
                  </Typography>
                  <Button variant="outlined" component="label" fullWidth sx={{ mb: 2 }}>
                    Upload Unlocked Badge
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={handleUnlockedBadgeChange}
                    />
                  </Button>
                  {unlockedBadgePreview && (
                    <Box display="flex" justifyContent="center">
                      <Avatar
                        src={unlockedBadgePreview}
                        alt="Unlocked Badge"
                        sx={{ width: 100, height: 100 }}
                      />
                    </Box>
                  )}
                </Paper>
              </Box>

              {/* Active Status */}
              <Box>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.is_active}
                      onChange={(e) => handleInputChange('is_active', e.target.checked)}
                    />
                  }
                  label="Active"
                />
              </Box>

              {/* Submit Buttons */}
              <Box>
                <Box display="flex" gap={2}>
                  <Button type="submit" variant="contained" startIcon={<Save />} disabled={loading}>
                    {loading ? 'Saving...' : isEdit ? 'Update Achievement' : 'Create Achievement'}
                  </Button>
                  <Button variant="outlined" onClick={() => navigate('/achievements')}>
                    Cancel
                  </Button>
                </Box>
              </Box>
            </Stack>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}
