/* eslint-disable perfectionist/sort-imports */
import type { Story, StoryImage, StoryQuiz } from 'src/types/story.types';
import type { CreateStoryData, UpdateStoryData } from 'src/services/stories.service';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'react-hot-toast';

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
import Chip from '@mui/material/Chip';

import { storiesService } from 'src/services/stories.service';
import { AgeGroup, StoryStatus, StoryAccessLevel } from 'src/types/story.types';
import { RichTextEditor } from 'src/components/rich-text-editor';
import { ImageUpload } from 'src/components/image-upload';
import { StoryImagesManager } from './story-images-manager';
import { StoryQuizManager } from './story-quiz-manager';
/* eslint-enable perfectionist/sort-imports */

// ----------------------------------------------------------------------

const storySchema = Yup.object().shape({
  title: Yup.string().required('Title is required').min(3).max(200),
  content: Yup.string()
    .required('Content is required')
    .test('word-count', 'Content must be between 10 and 3000 words', (value) => {
      if (!value) return false;
      // Strip HTML tags before counting words (same as helper text logic)
      const tmp = document.createElement('DIV');
      tmp.innerHTML = value;
      const plainText = tmp.textContent || tmp.innerText || '';
      const words = plainText
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0);
      return words.length >= 10 && words.length <= 3000;
    }),
  summary: Yup.string().max(500).optional(),
  cover_image: Yup.string()
    .transform((value) => (value === '' ? undefined : value))
    .url('Must be a valid URL')
    .optional(),
  author: Yup.string().max(100).optional(),
  age_group: Yup.string().required('Age group is required'),
  access_level: Yup.string().required('Access level is required'),
  status: Yup.string().required('Status is required'),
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
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [storyImageFiles, setStoryImageFiles] = useState<Map<number, File>>(new Map());
  const [batchNumber, setBatchNumber] = useState<number | null>(null);
  const [displayOrder, setDisplayOrder] = useState<number>(0);
  const [batchInfo, setBatchInfo] = useState<{
    maxBatch: number;
    batches: Array<{ batch_number: number; count: number }>;
  }>({ maxBatch: 10, batches: [] });
  const [batchError, setBatchError] = useState<string | null>(null);
  const [coverImageError, setCoverImageError] = useState<string | null>(null);
  const [batchValidated, setBatchValidated] = useState<boolean>(false);
  const [batchStories, setBatchStories] = useState<Array<{ id: string; display_order: number }>>([]); 
  const [suggestedOrders, setSuggestedOrders] = useState<number[]>([]);

  const isEdit = !!story;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(storySchema) as any,
    defaultValues: {
      title: '',
      content: '',
      summary: '',
      cover_image: '',
      author: '',
      age_group: '10-12',
      access_level: 'free',
      status: 'draft',
    },
  });

  const titleValue = watch('title');
  const contentValue = watch('content');

  // Fetch batch info when dialog opens
  useEffect(() => {
    if (open) {
      const fetchBatchInfo = async () => {
        try {
          const response = await storiesService.getBatchInfo();
          // Handle both wrapped and unwrapped responses
          const info = (response as any)?.data || response;
          if (info && typeof info.maxBatch === 'number') {
            setBatchInfo(info);
          } else {
            console.warn('Invalid batch info response, using defaults');
            setBatchInfo({ maxBatch: 10, batches: [] });
          }
        } catch (err) {
          console.error('Failed to fetch batch info:', err);
          // Use default values on error
          setBatchInfo({ maxBatch: 10, batches: [] });
        }
      };
      fetchBatchInfo();
    }
  }, [open]);

  // Fetch stories for the selected batch to determine available display orders
  useEffect(() => {
    if (open && batchNumber !== null) {
      const fetchBatchStories = async () => {
        try {
          const response = await storiesService.getAll({ batch_number: batchNumber.toString(), limit: 100 });
          const stories = (response as any).data || response;
          const storyList = Array.isArray(stories) ? stories : [];
          
          // Extract display orders from stories in this batch
          const displayOrders = storyList
            .filter((s: any) => s.id !== story?.id) // Exclude current story when editing
            .map((s: any) => s.display_order ?? 0);
          
          setBatchStories(storyList.map((s: any) => ({ id: s.id, display_order: s.display_order ?? 0 })));
          
          // Calculate suggested orders (next available sequential numbers)
          const maxOrder = displayOrders.length > 0 ? Math.max(...displayOrders) : -1;
          const suggested: number[] = [];
          
          // Suggest the next available order (maxOrder + 1)
          suggested.push(maxOrder + 1);
          
          // Also find any gaps in the sequence
          for (let i = 0; i <= maxOrder + 1 && suggested.length < 3; i++) {
            if (!displayOrders.includes(i) && !suggested.includes(i)) {
              suggested.push(i);
            }
          }
          
          setSuggestedOrders(suggested.sort((a, b) => a - b));
          
          // Auto-set display order to next available for new stories
          if (!story && displayOrder === 0) {
            setDisplayOrder(maxOrder + 1);
          }
        } catch (err) {
          console.error('Failed to fetch batch stories:', err);
          setBatchStories([]);
          setSuggestedOrders([0]);
        }
      };
      fetchBatchStories();
    } else {
      setBatchStories([]);
      setSuggestedOrders([0]);
    }
  }, [open, batchNumber, story?.id, displayOrder]);

  useEffect(() => {
    if (open) {
      if (story) {
        reset({
          title: story.title,
          content: story.content,
          summary: story.summary || '',
          cover_image: story.cover_image || '',
          author: story.author || '',
          age_group: story.age_group,
          access_level: story.access_level,
          status: story.status,
        });
        setImages(story.images || []);
        setQuizzes(story.quizzes || []);
        setCoverImageFile(null);
        setStoryImageFiles(new Map());
        setBatchNumber(story.batch_number || 1);
        setDisplayOrder(story.display_order || 0);
        setBatchError(null);
        setBatchValidated(false);
      } else {
        reset({
          title: '',
          content: '',
          summary: '',
          cover_image: '',
          author: '',
          age_group: '10-12',
          access_level: 'free',
          status: 'draft',
        });
        setImages([]);
        setQuizzes([]);
        setCoverImageFile(null);
        setStoryImageFiles(new Map());
        setBatchNumber(null);
        setDisplayOrder(0);
        setBatchStories([]);
        setSuggestedOrders([0]);
        setBatchError(null);
        setBatchValidated(false);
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
    console.log('🚀 onSubmit called with data:', data);
    try {
      setError(null);

      // Validate cover image is provided (required field)
      const coverImageValue = watch('cover_image');
      if (!coverImageValue && !coverImageFile) {
        setError('Cover image is required. Please upload an image.');
        return;
      }

      // Check for cover image dimension validation error
      if (coverImageError) {
        setError(coverImageError);
        return;
      }

      // Clean images: remove backend-generated fields AND filter out pending uploads
      const cleanedImages = images
        .filter((img) => !img.image_url.startsWith('pending-upload:'))
        .map((img) => ({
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
        age_group: data.age_group as AgeGroup,
        access_level: data.access_level as StoryAccessLevel,
        status: data.status as StoryStatus,
        images: cleanedImages,
        quizzes: cleanedQuizzes,
        batch_number: batchNumber ?? 1,
        display_order: displayOrder,
      };

      let storyId = story?.id;

      if (isEdit && story) {
        await storiesService.update(story.id, payload);
      } else {
        const created = await storiesService.create(payload);
        console.log('📦 Created story response:', created);
        console.log('📦 Type of created:', typeof created);
        console.log('📦 Keys in created:', Object.keys(created || {}));

        // Handle both wrapped and unwrapped responses
        const storyData = (created as any).data || created;
        storyId = storyData?.id;
        console.log('📌 Extracted storyId:', storyId);
      }

      console.log('📝 Story saved, storyId:', storyId);
      console.log('📁 coverImageFile:', coverImageFile);

      // Upload cover image to S3 if new file selected
      if (coverImageFile && storyId) {
        console.log('⬆️ Starting cover image upload...');
        toast.loading('Uploading cover image...');
        try {
          const result = await storiesService.uploadCoverImage(storyId, coverImageFile);
          console.log('✅ Cover image uploaded:', result.s3Key);
          toast.dismiss();
          toast.success('Cover image uploaded successfully');

          // No need to update - backend already saves S3 key to database
          // The signedUrl is only for preview purposes
          console.log('✅ Cover image S3 key saved to database by backend');
        } catch (uploadErr: any) {
          console.error('❌ Failed to upload cover image:', uploadErr);
          toast.dismiss();
          toast.error(`Cover image upload failed: ${uploadErr.message}`);
          setError(`Story saved, but cover image upload failed: ${uploadErr.message}`);
          // Still call onSuccess to refresh the list, but don't close dialog
          onSuccess();
          return;
        }
      } else {
        console.log('ℹ️ Skipping cover image upload - no file or no storyId');
        if (!coverImageFile) console.log('   Reason: No file selected');
        if (!storyId) console.log('   Reason: No storyId');
      }

      // Upload story images to S3 if files are selected
      if (storyImageFiles.size > 0 && storyId) {
        console.log(`⬆️ Starting ${storyImageFiles.size} story image(s) upload...`);
        const uploadedImages: StoryImage[] = [];
        let uploadErrorOccurred = false;

        for (const [index, file] of storyImageFiles.entries()) {
          try {
            toast.loading(`Uploading image ${index + 1} of ${storyImageFiles.size}...`);
            const result = await storiesService.uploadStoryImage(storyId, file);

            // Get the corresponding image metadata from the images array
            const imageData = images[index];

            // Only add if we have valid image metadata with required fields
            if (imageData && imageData.page_number && imageData.position) {
              uploadedImages.push({
                ...imageData,
                image_url: result.s3Key, // Store S3 key instead of signed URL
              });
              console.log(`✅ Story image ${index + 1} uploaded:`, result.s3Key);
            } else {
              console.warn(
                `⚠️ Skipping image ${index + 1}: Missing required metadata (page_number or position)`
              );
              console.log('Image data:', imageData);
            }
          } catch (uploadErr: any) {
            console.error(`❌ Failed to upload story image ${index + 1}:`, uploadErr);
            uploadErrorOccurred = true;
            toast.dismiss();
            toast.error(`Failed to upload image ${index + 1}`);
          }
        }

        toast.dismiss();

        if (uploadedImages.length > 0) {
          // Update story with the uploaded images
          try {
            await storiesService.update(storyId, {
              images: uploadedImages,
            });
            toast.success(`${uploadedImages.length} story image(s) uploaded successfully`);
            console.log(`✅ Story updated with ${uploadedImages.length} uploaded images`);
          } catch (updateErr: any) {
            console.error('❌ Failed to update story with images:', updateErr);
            toast.error('Failed to save uploaded images');
            uploadErrorOccurred = true;
          }
        } else if (storyImageFiles.size > 0) {
          console.warn('⚠️ Files were uploaded but no valid image metadata found to save');
          toast.error('Images uploaded but metadata is missing. Please add image details.');
          uploadErrorOccurred = true;
        }

        if (uploadErrorOccurred) {
          setError('Story saved, but some images failed to upload');
          onSuccess();
          return;
        }
      } else {
        console.log('ℹ️ Skipping story images upload - no files or no storyId');
      }

      toast.success(isEdit ? 'Story updated successfully' : 'Story created successfully');
      onSuccess();
      handleClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred');
    }
  };

  // Handle file selection for story images during creation
  const handleStoryImageFileSelect = (index: number, file: File) => {
    console.log(`📎 File selected for story image ${index + 1}:`, file.name);
    setStoryImageFiles((prev) => {
      const newMap = new Map(prev);
      newMap.set(index, file);
      return newMap;
    });
  };

  const handleClose = () => {
    reset();
    setError(null);
    setWordCount(0);
    setImages([]);
    setQuizzes([]);
    setCoverImageFile(null);
    setBatchNumber(null);
    setDisplayOrder(0);
    setBatchStories([]);
    setSuggestedOrders([0]);
    setBatchError(null);
    setBatchValidated(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
      <DialogTitle>{isEdit ? 'Edit Story' : 'Create New Story'}</DialogTitle>

      <form onSubmit={handleSubmit(onSubmit, (formErrors) => {
        console.error('❌ Form validation errors:', formErrors);
        // Show any validation errors to the user
        const errorMessages = Object.entries(formErrors)
          .map(([field, err]) => `${field}: ${(err as any)?.message || 'Invalid'}`)
          .join(', ');
        if (errorMessages) {
          setError(`Validation errors: ${errorMessages}`);
        }
      })}>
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
                `${wordCount} words (${3000 - wordCount} remaining, max 3000 words)`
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

            <TextField
              {...register('author')}
              label="Author (Optional)"
              fullWidth
              error={!!errors.author}
              helperText={errors.author?.message}
            />

            {/* Cover Image Upload */}
            <ImageUpload
              value={watch('cover_image')}
              onChange={(url) => setValue('cover_image', url)}
              onFileSelect={(file) => {
                console.log('📸 StoryForm: Cover image file selected', file.name);
                setCoverImageFile(file);
              }}
              onRemove={() => {
                console.log('🗑️ StoryForm: Cover image removed');
                setCoverImageFile(null);
                setCoverImageError(null);
              }}
              label="Cover Image"
              helperText="Required: Upload a cover image (max 10MB)"
              error={!!errors.cover_image || !!coverImageError}
              required
              showPreview
              previewSize={150}
              maxSizeMB={10}
              onValidationError={(err) => setCoverImageError(err)}
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Controller
                name="age_group"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth required error={!!errors.age_group}>
                    <InputLabel>Age Group</InputLabel>
                    <Select {...field} label="Age Group">
                      <MenuItem value="7-9">7-9 years</MenuItem>
                      <MenuItem value="10-12">10-12 years</MenuItem>
                      <MenuItem value="13-15">13-15 years</MenuItem>
                    </Select>
                    {errors.age_group && (
                      <FormHelperText>{errors.age_group.message}</FormHelperText>
                    )}
                  </FormControl>
                )}
              />

              <Controller
                name="access_level"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth required error={!!errors.access_level}>
                    <InputLabel>Access Level</InputLabel>
                    <Select {...field} label="Access Level">
                      <MenuItem value="free">Free</MenuItem>
                      <MenuItem value="premium">Premium</MenuItem>
                    </Select>
                    {errors.access_level && (
                      <FormHelperText>{errors.access_level.message}</FormHelperText>
                    )}
                  </FormControl>
                )}
              />

              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth required error={!!errors.status}>
                    <InputLabel>Status</InputLabel>
                    <Select {...field} label="Status">
                      <MenuItem value="draft">Draft</MenuItem>
                      <MenuItem value="active">Active</MenuItem>
                      <MenuItem value="inactive">Inactive</MenuItem>
                    </Select>
                    {errors.status && <FormHelperText>{errors.status.message}</FormHelperText>}
                  </FormControl>
                )}
              />
            </Stack>

            {/* Batch Number Selection */}
            <FormControl fullWidth error={!!batchError} required>
              <InputLabel shrink>Batch Number</InputLabel>
              <Select
                value={batchNumber !== null ? String(batchNumber) : ''}
                onChange={async (e) => {
                  const value = e.target.value as string;
                  if (value === 'add-new') {
                    // Add new batch (maxBatch + 1, or 11 if maxBatch is 10)
                    const newBatch = Math.max(batchInfo.maxBatch || 10, 10) + 1;
                    setBatchNumber(newBatch);
                    setDisplayOrder(0); // Reset display order for new batch
                    setBatchInfo((prev) => ({
                      ...prev,
                      maxBatch: newBatch,
                    }));
                    setBatchError(null);
                    setBatchValidated(true);
                  } else if (value === '') {
                    setBatchNumber(null);
                    setDisplayOrder(0);
                    setBatchError(null);
                    setBatchValidated(false);
                  } else {
                    const selectedBatch = Number(value);
                    // Validate batch before setting
                    try {
                      const response = await storiesService.validateBatch(selectedBatch, story?.id);
                      // Handle both wrapped and unwrapped responses
                      const validation = (response as any)?.data || response;
                      if (!validation.valid) {
                        setBatchError(
                          validation.message || `Batch ${selectedBatch} is full (10 stories max)`
                        );
                        setBatchValidated(false);
                        // Still allow selection but show error
                      } else {
                        setBatchError(null);
                        setBatchValidated(true);
                      }
                    } catch (err) {
                      console.error('Failed to validate batch:', err);
                      setBatchValidated(false);
                    }
                    setBatchNumber(selectedBatch);
                    // Display order will be auto-set by the useEffect when batch stories are fetched
                  }
                }}
                label="Batch Number"
                displayEmpty
                notched
                renderValue={(selected) => {
                  if (!selected || selected === '') {
                    return <Typography color="text.secondary">Select a batch...</Typography>;
                  }
                  return `Batch ${selected}`;
                }}
              >
                {/* Placeholder option - hidden since we use renderValue */}
                <MenuItem value="" disabled sx={{ display: 'none' }}>
                  Select a batch...
                </MenuItem>
                {/* Always show batches 1-10, plus any additional batches beyond 10 */}
                {Array.from(
                  { length: Math.max(10, batchInfo.maxBatch || 10) },
                  (_, i) => i + 1
                ).map((num) => {
                  const batchData = batchInfo.batches.find((b) => b.batch_number === num);
                  const count = batchData?.count || 0;
                  const isFull = count >= 100;
                  const isCurrentBatch = story?.batch_number === num;

                  return (
                    <MenuItem
                      key={num}
                      value={String(num)}
                      disabled={isFull && !isCurrentBatch}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        ...(isFull && !isCurrentBatch && { opacity: 0.5 }),
                      }}
                    >
                      <span>Batch {num}</span>
                      <Typography
                        component="span"
                        variant="caption"
                        sx={{
                          ml: 2,
                          color: isFull ? 'error.main' : 'text.secondary',
                        }}
                      >
                        ({count}/100 stories)
                      </Typography>
                    </MenuItem>
                  );
                })}
                <MenuItem value="add-new" sx={{ borderTop: 1, borderColor: 'divider', mt: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', color: 'primary.main' }}>
                    <Typography>
                      + Add New Batch ({Math.max(batchInfo.maxBatch || 10, 10) + 1})
                    </Typography>
                  </Box>
                </MenuItem>
              </Select>
              {batchError && <FormHelperText error>{batchError}</FormHelperText>}
              {!batchError && batchValidated && (
                <FormHelperText sx={{ color: '#22c55e' }}>✓ Batch is available</FormHelperText>
              )}
              {!batchError && !batchValidated && (
                <FormHelperText>
                  Select a batch for this story (max 100 stories per batch)
                </FormHelperText>
              )}
            </FormControl>

            {/* Display Order within Batch */}
            <Box>
              <TextField
                label="Display Order (within batch)"
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 0)}
                fullWidth
                disabled={batchNumber === null}
                helperText={
                  batchNumber === null
                    ? 'Select a batch first to set display order'
                    : 'Lower numbers appear first in the batch'
                }
                inputProps={{ min: 0 }}
              />
              
              {/* Suggested Orders */}
              {batchNumber !== null && suggestedOrders.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ mr: 1 }}>
                    Suggested orders:
                  </Typography>
                  <Stack direction="row" spacing={0.5} sx={{ display: 'inline-flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {suggestedOrders.map((order) => (
                      <Chip
                        key={order}
                        label={order}
                        size="small"
                        onClick={() => setDisplayOrder(order)}
                        color={displayOrder === order ? 'primary' : 'default'}
                        variant={displayOrder === order ? 'filled' : 'outlined'}
                        sx={{ cursor: 'pointer' }}
                      />
                    ))}
                  </Stack>
                </Box>
              )}
              
              {/* Show existing orders in this batch */}
              {batchNumber !== null && batchStories.length > 0 && (
                <Box sx={{ mt: 1, p: 1, bgcolor: 'background.neutral', borderRadius: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Existing orders in Batch {batchNumber}: {' '}
                    {batchStories
                      .map((s) => s.display_order)
                      .sort((a, b) => a - b)
                      .join(', ')}
                  </Typography>
                </Box>
              )}
            </Box>

            {/* Story Images Manager */}
            <StoryImagesManager
              images={images}
              onChange={setImages}
              storyId={story?.id}
              onFileSelect={handleStoryImageFileSelect}
            />

            {/* Quiz Manager - Available for all stories (free & premium) */}
            <StoryQuizManager quizzes={quizzes} onChange={setQuizzes} />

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
          <LoadingButton
            type="submit"
            variant="contained"
            loading={isSubmitting}
            onClick={async (e) => {
              e.preventDefault();
              
              // Manually trigger validation
              const isValid = await trigger();
              
              if (isValid) {
                // Manually call handleSubmit
                handleSubmit(onSubmit, (formErrors) => {
                  const errorMessages = Object.entries(formErrors)
                    .map(([field, err]) => `${field}: ${(err as any)?.message || 'Invalid'}`)
                    .join(', ');
                  if (errorMessages) {
                    setError(`Validation errors: ${errorMessages}`);
                  }
                })();
              } else {
                // Show errors
                const errorMessages = Object.entries(errors)
                  .map(([field, err]) => `${field}: ${(err as any)?.message || 'Invalid'}`)
                  .join(', ');
                setError(`Validation errors: ${errorMessages || 'Please check all required fields'}`);
              }
            }}
          >
            {isEdit ? 'Update Story' : 'Create Story'}
          </LoadingButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
