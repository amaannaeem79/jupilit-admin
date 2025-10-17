/* eslint-disable perfectionist/sort-imports */
import type { Story, StoryImage, StoryQuiz } from 'src/types/story.types';
import type { CreateStoryData, UpdateStoryData } from 'src/services/stories.service';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

import LoadingButton from '@mui/lab/LoadingButton';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import FormHelperText from '@mui/material/FormHelperText';

import { storiesService } from 'src/services/stories.service';
import { AgeGroup, StoryCategory, StoryStatus, StoryAccessLevel } from 'src/types/story.types';
import { RichTextEditor } from 'src/components/rich-text-editor';
import { StoryImagesManager } from './story-images-manager';
import { StoryQuizManager } from './story-quiz-manager';
/* eslint-enable perfectionist/sort-imports */

// ----------------------------------------------------------------------

const storySchema = Yup.object().shape({
  title: Yup.string().required('Title is required').min(3).max(200),
  content: Yup.string()
    .required('Content is required')
    .test('word-count', 'Content must be between 10 and 1000 words', (value) => {
      if (!value) return false;
      const words = value
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0);
      return words.length >= 10 && words.length <= 1000;
    }),
  summary: Yup.string().max(500).optional(),
  cover_image: Yup.string().url('Must be a valid URL').optional(),
  author: Yup.string().max(100).optional(),
  category: Yup.string().required('Category is required'),
  age_group: Yup.string().required('Age group is required'),
  access_level: Yup.string().required('Access level is required'),
  status: Yup.string().required('Status is required'),
  points_reward: Yup.number().min(0).optional(),
});

type FormData = Yup.InferType<typeof storySchema>;

type StoryFormDialogProps = {
  open: boolean;
  story: Story | null;
  onClose: () => void;
  onSuccess: () => void;
};

export function StoryFormDialog({ open, story, onClose, onSuccess }: StoryFormDialogProps) {
  const [error, setError] = useState<string | null>(null);
  const [wordCount, setWordCount] = useState(0);
  const [images, setImages] = useState<StoryImage[]>([]);
  const [quizzes, setQuizzes] = useState<StoryQuiz[]>([]);

  const isEdit = !!story;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(storySchema) as any,
    defaultValues: {
      title: '',
      content: '',
      summary: '',
      cover_image: '',
      author: '',
      category: 'adventure',
      age_group: '9-12',
      access_level: 'free',
      status: 'draft',
      points_reward: 10,
    },
  });

  const titleValue = watch('title');
  const contentValue = watch('content');
  const categoryValue = watch('category');
  const ageGroupValue = watch('age_group');
  const accessLevelValue = watch('access_level');
  const statusValue = watch('status');

  useEffect(() => {
    if (open) {
      if (story) {
        reset({
          title: story.title,
          content: story.content,
          summary: story.summary || '',
          cover_image: story.cover_image || '',
          author: story.author || '',
          category: story.category,
          age_group: story.age_group,
          access_level: story.access_level,
          status: story.status,
          points_reward: story.points_reward,
        });
        setImages(story.images || []);
        setQuizzes(story.quizzes || []);
      } else {
        reset({
          title: '',
          content: '',
          summary: '',
          cover_image: '',
          author: '',
          category: 'adventure',
          age_group: '9-12',
          access_level: 'free',
          status: 'draft',
          points_reward: 10,
        });
        setImages([]);
        setQuizzes([]);
      }
    }
  }, [open, story, reset]);

  // Helper function to strip HTML tags for word count
  const stripHtml = (html: string): string => {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  useEffect(() => {
    if (contentValue) {
      const plainText = stripHtml(contentValue);
      const words = plainText
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0);
      setWordCount(words.length);
    } else {
      setWordCount(0);
    }
  }, [contentValue]);

  const onSubmit = async (data: FormData) => {
    try {
      setError(null);

      // Clean images: remove backend-generated fields
      const cleanedImages = images.map((img) => ({
        id: img.id,
        image_url: img.image_url,
        page_number: img.page_number,
        position: img.position,
        display_order: img.display_order,
        alt_text: img.alt_text,
        caption: img.caption,
        width_percentage: img.width_percentage,
      }));

      // Clean quizzes: remove backend-generated fields
      const cleanedQuizzes = quizzes.map((quiz) => ({
        id: quiz.id,
        question: quiz.question,
        option_a: quiz.option_a,
        option_b: quiz.option_b,
        option_c: quiz.option_c,
        option_d: quiz.option_d,
        correct_answer: quiz.correct_answer,
        display_order: quiz.display_order,
        points_reward: quiz.points_reward,
        explanation: quiz.explanation,
      }));

      const payload = {
        title: data.title,
        content: data.content,
        summary: data.summary || undefined,
        cover_image: data.cover_image || undefined,
        author: data.author || undefined,
        category: data.category as StoryCategory,
        age_group: data.age_group as AgeGroup,
        access_level: data.access_level as StoryAccessLevel,
        status: data.status as StoryStatus,
        points_reward: data.points_reward || undefined,
        images: cleanedImages.length > 0 ? cleanedImages : undefined,
        quizzes:
          data.access_level === 'premium' && cleanedQuizzes.length > 0 ? cleanedQuizzes : undefined,
      };

      if (isEdit && story) {
        await storiesService.update(story.id, payload);
      } else {
        await storiesService.create(payload);
      }

      onSuccess();
      handleClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred');
    }
  };

  const handleClose = () => {
    reset();
    setError(null);
    setWordCount(0);
    setImages([]);
    setQuizzes([]);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
      <DialogTitle>{isEdit ? 'Edit Story' : 'Create New Story'}</DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent dividers sx={{ maxHeight: '70vh' }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Stack spacing={3}>
            <RichTextEditor
              value={titleValue}
              onChange={(value) => setValue('title', value, { shouldValidate: true })}
              label="Title"
              placeholder="Enter story title..."
              required
              error={!!errors.title}
              helperText={errors.title?.message}
              height={80}
              toolbar="simple"
              maxLength={200}
              showCharCount
            />

            <RichTextEditor
              value={contentValue}
              onChange={(value) => setValue('content', value, { shouldValidate: true })}
              label="Story Content"
              placeholder="Write your story here..."
              required
              error={!!errors.content}
              helperText={
                errors.content?.message ||
                `${wordCount} words (${1000 - wordCount} remaining, max 1000 words)`
              }
              height={400}
              toolbar="full"
              showCharCount
            />

            <TextField
              {...register('summary')}
              label="Summary (Optional)"
              fullWidth
              multiline
              rows={3}
              error={!!errors.summary}
              helperText={errors.summary?.message || 'Brief description of the story'}
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                {...register('author')}
                label="Author (Optional)"
                fullWidth
                error={!!errors.author}
                helperText={errors.author?.message}
              />

              <TextField
                {...register('cover_image')}
                label="Cover Image URL (Optional)"
                fullWidth
                error={!!errors.cover_image}
                helperText={errors.cover_image?.message}
              />
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <FormControl fullWidth required error={!!errors.category}>
                <InputLabel>Category</InputLabel>
                <Select
                  {...register('category')}
                  label="Category"
                  value={categoryValue || 'adventure'}
                >
                  <MenuItem value="adventure">Adventure</MenuItem>
                  <MenuItem value="fantasy">Fantasy</MenuItem>
                  <MenuItem value="science">Science</MenuItem>
                  <MenuItem value="history">History</MenuItem>
                  <MenuItem value="fairy_tale">Fairy Tale</MenuItem>
                  <MenuItem value="mystery">Mystery</MenuItem>
                  <MenuItem value="comedy">Comedy</MenuItem>
                  <MenuItem value="educational">Educational</MenuItem>
                </Select>
                {errors.category && <FormHelperText>{errors.category.message}</FormHelperText>}
              </FormControl>

              <FormControl fullWidth required error={!!errors.age_group}>
                <InputLabel>Age Group</InputLabel>
                <Select
                  {...register('age_group')}
                  label="Age Group"
                  value={ageGroupValue || '9-12'}
                >
                  <MenuItem value="7-8">7-8 years</MenuItem>
                  <MenuItem value="9-12">9-12 years</MenuItem>
                  <MenuItem value="13-15">13-15 years</MenuItem>
                </Select>
                {errors.age_group && <FormHelperText>{errors.age_group.message}</FormHelperText>}
              </FormControl>
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <FormControl fullWidth required error={!!errors.access_level}>
                <InputLabel>Access Level</InputLabel>
                <Select
                  {...register('access_level')}
                  label="Access Level"
                  value={accessLevelValue || 'free'}
                >
                  <MenuItem value="free">Free</MenuItem>
                  <MenuItem value="premium">Premium</MenuItem>
                </Select>
                {errors.access_level && (
                  <FormHelperText>{errors.access_level.message}</FormHelperText>
                )}
              </FormControl>

              <FormControl fullWidth required error={!!errors.status}>
                <InputLabel>Status</InputLabel>
                <Select {...register('status')} label="Status" value={statusValue || 'draft'}>
                  <MenuItem value="draft">Draft</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
                {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
              </FormControl>
            </Stack>

            <TextField
              {...register('points_reward')}
              label="Points Reward"
              type="number"
              fullWidth
              error={!!errors.points_reward}
              helperText={errors.points_reward?.message || 'Points awarded for reading this story'}
            />

            {/* Story Images Manager */}
            <StoryImagesManager images={images} onChange={setImages} />

            {/* Quiz Manager - Only show for Premium stories */}
            {accessLevelValue === 'premium' && (
              <StoryQuizManager quizzes={quizzes} onChange={setQuizzes} />
            )}

            <Box sx={{ p: 2, bgcolor: 'background.neutral', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary">
                💡 <strong>Tip:</strong> The system will automatically calculate word count, reading
                time, and suggested pages when you save the story.
              </Typography>
            </Box>
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            {isEdit ? 'Update Story' : 'Create Story'}
          </LoadingButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
