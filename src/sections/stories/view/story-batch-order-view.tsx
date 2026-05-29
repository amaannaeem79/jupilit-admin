import type { StoryListItem } from 'src/shared/backend-types';

import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import CircularProgress from '@mui/material/CircularProgress';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

import { DashboardContent } from 'src/layouts/dashboard';
import { storiesService } from 'src/services/stories.service';

// ----------------------------------------------------------------------

interface BatchGroup {
  batch_number: number;
  stories: StoryListItem[];
}

export function StoryBatchOrderView() {
  const navigate = useNavigate();
  const [batches, setBatches] = useState<BatchGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  // Fetch all stories grouped by batch
  const fetchStories = useCallback(async () => {
    try {
      setLoading(true);
      const response = await storiesService.getAll({ limit: 500 });
      const stories = (response as any).data || response;

      // Group stories by batch
      const storyList: StoryListItem[] = Array.isArray(stories) ? stories : [];
      const batchMap = new Map<number, StoryListItem[]>();

      storyList.forEach((story: StoryListItem) => {
        const batchNum = story.batch_number || 0;
        if (!batchMap.has(batchNum)) {
          batchMap.set(batchNum, []);
        }
        batchMap.get(batchNum)!.push(story);
      });

      // Sort stories within each batch by display_order
      const batchGroups: BatchGroup[] = [];
      batchMap.forEach((batchStories, batchNum) => {
        batchStories.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
        batchGroups.push({ batch_number: batchNum, stories: batchStories });
      });

      // Sort batches by batch number
      batchGroups.sort((a, b) => a.batch_number - b.batch_number);

      setBatches(batchGroups);
    } catch (error) {
      console.error('Failed to fetch stories:', error);
      toast.error('Failed to load stories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStories();
  }, [fetchStories]);

  // Move story up in order
  const handleMoveUp = async (batchIndex: number, storyIndex: number) => {
    if (storyIndex === 0) return; // Already at top

    const batch = batches[batchIndex];
    const story = batch.stories[storyIndex];
    const prevStory = batch.stories[storyIndex - 1];

    setUpdating(story.id);
    try {
      // After swap, story will be at position (storyIndex - 1) and prevStory at position (storyIndex)
      // Assign sequential display_order values based on final positions
      const newStoryOrder = storyIndex - 1;
      const newPrevStoryOrder = storyIndex;

      await Promise.all([
        storiesService.reorderStory(story.id, newStoryOrder),
        storiesService.reorderStory(prevStory.id, newPrevStoryOrder),
      ]);

      // Update local state with new display_order values
      const newBatches = [...batches];
      const newStories = batch.stories.map((s) => {
        if (s.id === story.id) {
          return { ...s, display_order: newStoryOrder };
        }
        if (s.id === prevStory.id) {
          return { ...s, display_order: newPrevStoryOrder };
        }
        return s;
      });
      // Re-sort by display_order to ensure correct visual order
      newStories.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
      newBatches[batchIndex] = { ...batch, stories: newStories };
      setBatches(newBatches);

      toast.success('Order updated');
    } catch (error) {
      console.error('Failed to update order:', error);
      toast.error('Failed to update order');
    } finally {
      setUpdating(null);
    }
  };

  // Move story down in order
  const handleMoveDown = async (batchIndex: number, storyIndex: number) => {
    const batch = batches[batchIndex];
    if (storyIndex >= batch.stories.length - 1) return; // Already at bottom

    const story = batch.stories[storyIndex];
    const nextStory = batch.stories[storyIndex + 1];

    setUpdating(story.id);
    try {
      // After swap, story will be at position (storyIndex + 1) and nextStory at position (storyIndex)
      // Assign sequential display_order values based on final positions
      const newStoryOrder = storyIndex + 1;
      const newNextStoryOrder = storyIndex;

      await Promise.all([
        storiesService.reorderStory(story.id, newStoryOrder),
        storiesService.reorderStory(nextStory.id, newNextStoryOrder),
      ]);

      // Update local state with new display_order values
      const newBatches = [...batches];
      const newStories = batch.stories.map((s) => {
        if (s.id === story.id) {
          return { ...s, display_order: newStoryOrder };
        }
        if (s.id === nextStory.id) {
          return { ...s, display_order: newNextStoryOrder };
        }
        return s;
      });
      // Re-sort by display_order to ensure correct visual order
      newStories.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
      newBatches[batchIndex] = { ...batch, stories: newStories };
      setBatches(newBatches);

      toast.success('Order updated');
    } catch (error) {
      console.error('Failed to update order:', error);
      toast.error('Failed to update order');
    } finally {
      setUpdating(null);
    }
  };

  // Strip HTML from title
  const stripHtml = (html: string): string => {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  if (loading) {
    return (
      <DashboardContent>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
          <CircularProgress size={48} />
        </Box>
      </DashboardContent>
    );
  }

  return (
    <DashboardContent>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box display="flex" alignItems="center" mb={2}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/admin/stories')}
            sx={{ mr: 2 }}
          >
            Back to Stories
          </Button>
        </Box>
        <Typography variant="h4" sx={{ mb: 1 }}>
          Story Batch Order
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Use the arrow buttons to reorder stories within each batch. Changes are saved immediately.
        </Typography>
      </Box>

      {/* Batch Cards */}
      <Stack spacing={3}>
        {batches.map((batch, batchIndex) => (
          <Card
            key={batch.batch_number}
            sx={{
              overflow: 'visible',
              boxShadow: (theme) => theme.shadows[2],
            }}
          >
            {/* Batch Header */}
            <Box
              sx={{
                px: 3,
                py: 2,
                display: 'flex',
                alignItems: 'center',
                borderBottom: 1,
                borderColor: 'divider',
                bgcolor: 'primary.lighter',
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Batch {batch.batch_number || 'Unassigned'}
              </Typography>
              <Chip
                label={`${batch.stories.length} ${batch.stories.length === 1 ? 'story' : 'stories'}`}
                size="small"
                color="primary"
                sx={{ ml: 2 }}
              />
            </Box>

            {/* Stories List */}
            <Box sx={{ p: 2 }}>
              <Stack spacing={1}>
                {batch.stories.map((story, storyIndex) => (
                  <Box
                    key={story.id}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      px: 2,
                      py: 1.5,
                      borderRadius: 1.5,
                      bgcolor: 'background.neutral',
                      border: 1,
                      borderColor: 'transparent',
                      transition: 'all 0.2s ease-in-out',
                      '&:hover': {
                        bgcolor: 'action.hover',
                        borderColor: 'primary.light',
                        boxShadow: 1,
                      },
                    }}
                  >
                    {/* Position Badge */}
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        bgcolor: 'primary.main',
                        color: 'primary.contrastText',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: 14,
                        mr: 2,
                        flexShrink: 0,
                      }}
                    >
                      {storyIndex + 1}
                    </Box>

                    {/* Story Title */}
                    <Typography
                      variant="body1"
                      sx={{
                        flex: 1,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        fontWeight: 500,
                      }}
                    >
                      {stripHtml(story.title)}
                    </Typography>

                    {/* Order Badge */}
                    <Chip
                      label={`Order: ${story.display_order ?? 0}`}
                      size="small"
                      variant="outlined"
                      sx={{ mr: 2, minWidth: 80 }}
                    />

                    {/* Action Buttons */}
                    <Stack direction="row" spacing={0.5}>
                      <Tooltip title="Move Up">
                        <span>
                          <IconButton
                            size="small"
                            onClick={() => handleMoveUp(batchIndex, storyIndex)}
                            disabled={storyIndex === 0 || updating === story.id}
                            sx={{
                              bgcolor: 'background.paper',
                              border: 1,
                              borderColor: 'divider',
                              '&:hover': {
                                bgcolor: 'success.lighter',
                                borderColor: 'success.main',
                              },
                              '&:disabled': {
                                opacity: 0.4,
                              },
                            }}
                          >
                            {updating === story.id ? (
                              <CircularProgress size={18} />
                            ) : (
                              <ArrowUpwardIcon sx={{ fontSize: 18, color: 'success.main' }} />
                            )}
                          </IconButton>
                        </span>
                      </Tooltip>
                      <Tooltip title="Move Down">
                        <span>
                          <IconButton
                            size="small"
                            onClick={() => handleMoveDown(batchIndex, storyIndex)}
                            disabled={storyIndex >= batch.stories.length - 1 || updating === story.id}
                            sx={{
                              bgcolor: 'background.paper',
                              border: 1,
                              borderColor: 'divider',
                              '&:hover': {
                                bgcolor: 'error.lighter',
                                borderColor: 'error.main',
                              },
                              '&:disabled': {
                                opacity: 0.4,
                              },
                            }}
                          >
                            {updating === story.id ? (
                              <CircularProgress size={18} />
                            ) : (
                              <ArrowDownwardIcon sx={{ fontSize: 18, color: 'error.main' }} />
                            )}
                          </IconButton>
                        </span>
                      </Tooltip>
                    </Stack>
                  </Box>
                ))}

                {batch.stories.length === 0 && (
                  <Box
                    sx={{
                      py: 4,
                      textAlign: 'center',
                      bgcolor: 'background.neutral',
                      borderRadius: 1,
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      No stories in this batch
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Box>
          </Card>
        ))}

        {batches.length === 0 && (
          <Card sx={{ p: 6, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              No stories found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Create some stories to manage their batch order.
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate('/admin/stories')}
              sx={{ mt: 3 }}
            >
              Go to Stories
            </Button>
          </Card>
        )}
      </Stack>
    </DashboardContent>
  );
}
