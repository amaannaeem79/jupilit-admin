import type { Story } from 'src/types/story.types';

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Chip,
  Divider,
} from '@mui/material';

import { StoryQuizView } from './story-quiz-view';

interface StoryDetailDialogProps {
  open: boolean;
  story: Story | null;
  onClose: () => void;
  onEdit?: () => void;
}

export function StoryDetailDialog({ open, story, onClose, onEdit }: StoryDetailDialogProps) {
  if (!story) return null;

  // Helper function to strip HTML tags for word count
  const stripHtml = (html: string): string => {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const wordCount = story.content
    ? stripHtml(story.content)
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0).length
    : 0;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle sx={{ pb: 2 }}>
        <Typography
          variant="h5"
          component="div"
          fontWeight={600}
          dangerouslySetInnerHTML={{ __html: story.title }}
        />
        <Box sx={{ display: 'flex', gap: 1, mt: 1.5, flexWrap: 'wrap' }}>
          <Chip
            label={story.status}
            color={
              story.status === 'active'
                ? 'success'
                : story.status === 'draft'
                  ? 'default'
                  : 'warning'
            }
            size="small"
          />
          <Chip label={story.category} color="primary" variant="outlined" size="small" />
          <Chip label={story.age_group} color="secondary" variant="outlined" size="small" />
          <Chip
            label={story.access_level === 'free' ? 'Free' : 'Premium'}
            color="info"
            variant="outlined"
            size="small"
          />
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        {/* Summary Section */}
        {story.summary && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom fontWeight={600}>
              Summary
            </Typography>
            <Typography variant="body2" color="text.primary" sx={{ lineHeight: 1.7 }}>
              {story.summary}
            </Typography>
          </Box>
        )}

        <Divider sx={{ my: 2 }} />

        {/* Story Content */}
        <Box sx={{ mb: 3 }}>
          <Box
            sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}
          >
            <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
              Story Content
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {wordCount} words
            </Typography>
          </Box>
          <Box
            sx={{
              bgcolor: 'background.neutral',
              p: 2.5,
              borderRadius: 1.5,
              maxHeight: 400,
              overflow: 'auto',
              border: '1px solid',
              borderColor: 'divider',
              '& p': {
                marginBottom: 1,
              },
              '& h1, & h2, & h3': {
                fontWeight: 600,
                marginTop: 2,
                marginBottom: 1,
              },
              '& ul, & ol': {
                paddingLeft: 3,
                marginBottom: 1,
              },
              '& blockquote': {
                borderLeft: '4px solid',
                borderColor: 'divider',
                paddingLeft: 2,
                marginLeft: 0,
                fontStyle: 'italic',
              },
            }}
          >
            <Typography
              variant="body2"
              component="div"
              sx={{
                lineHeight: 1.8,
                fontFamily: 'Georgia, serif',
              }}
              dangerouslySetInnerHTML={{ __html: story.content }}
            />
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Additional Details */}
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
          {story.author && (
            <Box>
              <Typography variant="caption" color="text.secondary" display="block">
                Author
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {story.author}
              </Typography>
            </Box>
          )}

          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Points Reward
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {story.points_reward} points
            </Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Views
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {story.views || 0}
            </Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Likes
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {story.likes || 0}
            </Typography>
          </Box>
        </Box>

        {story.cover_image && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box>
              <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                Cover Image
              </Typography>
              <Box
                component="img"
                src={story.cover_image}
                alt={story.title}
                sx={{
                  width: '100%',
                  maxHeight: 300,
                  objectFit: 'cover',
                  borderRadius: 1.5,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              />
            </Box>
          </>
        )}

        {/* Story Images */}
        {story.images && story.images.length > 0 && (
          <>
            <Divider sx={{ my: 2 }} />
            <Box>
              <Typography variant="subtitle2" color="text.secondary" fontWeight={600} mb={2}>
                Story Images ({story.images.length})
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {story.images
                  .sort((a, b) => {
                    if (a.page_number !== b.page_number) {
                      return a.page_number - b.page_number;
                    }
                    return (a.display_order || 0) - (b.display_order || 0);
                  })
                  .map((image, index) => (
                    <Box
                      key={index}
                      sx={{
                        p: 2,
                        bgcolor: 'background.neutral',
                        borderRadius: 1.5,
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 1, mb: 1.5, flexWrap: 'wrap' }}>
                        <Chip label={`Page ${image.page_number}`} size="small" color="primary" />
                        <Chip
                          label={image.position.toUpperCase()}
                          size="small"
                          variant="outlined"
                        />
                        {image.display_order !== undefined && image.display_order > 0 && (
                          <Chip
                            label={`Order: ${image.display_order}`}
                            size="small"
                            variant="outlined"
                          />
                        )}
                        {image.width_percentage && image.width_percentage !== 100 && (
                          <Chip
                            label={`Width: ${image.width_percentage}%`}
                            size="small"
                            variant="outlined"
                          />
                        )}
                      </Box>
                      <Box
                        component="img"
                        src={image.image_url}
                        alt={image.alt_text || `Story image ${index + 1}`}
                        sx={{
                          width: `${image.width_percentage || 100}%`,
                          maxHeight: 250,
                          objectFit: 'contain',
                          borderRadius: 1,
                          bgcolor: 'background.paper',
                        }}
                      />
                      {image.caption && (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          display="block"
                          mt={1}
                          fontStyle="italic"
                        >
                          {image.caption}
                        </Typography>
                      )}
                    </Box>
                  ))}
              </Box>
            </Box>
          </>
        )}

        {/* Quiz Questions - Only for Premium stories */}
        {story.access_level === 'premium' && story.quizzes && story.quizzes.length > 0 && (
          <>
            <Divider sx={{ my: 2 }} />
            <StoryQuizView quizzes={story.quizzes} />
          </>
        )}

        {/* Timestamps */}
        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Created
            </Typography>
            <Typography variant="body2">
              {new Date(story.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Last Updated
            </Typography>
            <Typography variant="body2">
              {new Date(story.updated_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} variant="outlined" color="inherit">
          Close
        </Button>
        {onEdit && (
          <Button onClick={onEdit} variant="contained" color="primary">
            Edit Story
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
