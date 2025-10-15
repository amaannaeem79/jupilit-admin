import type { StoryImage } from 'src/types/story.types';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import CardContent from '@mui/material/CardContent';
import FormHelperText from '@mui/material/FormHelperText';

import { Iconify } from 'src/components/iconify';

import { ImagePosition } from 'src/types/story.types';

// ----------------------------------------------------------------------

type StoryImagesManagerProps = {
  images: StoryImage[];
  onChange: (images: StoryImage[]) => void;
  maxPages?: number;
};

export function StoryImagesManager({ images, onChange, maxPages = 10 }: StoryImagesManagerProps) {
  const [newImage, setNewImage] = useState<Partial<StoryImage>>({
    image_url: '',
    page_number: 1,
    position: ImagePosition.TOP,
    display_order: 0,
    alt_text: '',
    caption: '',
    width_percentage: 100,
  });

  const handleAddImage = () => {
    if (newImage.image_url && newImage.page_number && newImage.position) {
      const imageToAdd: StoryImage = {
        image_url: newImage.image_url,
        page_number: newImage.page_number,
        position: newImage.position,
        display_order: newImage.display_order || 0,
        alt_text: newImage.alt_text || undefined,
        caption: newImage.caption || undefined,
        width_percentage: newImage.width_percentage || 100,
      };

      onChange([...images, imageToAdd]);

      // Reset form
      setNewImage({
        image_url: '',
        page_number: 1,
        position: ImagePosition.TOP,
        display_order: 0,
        alt_text: '',
        caption: '',
        width_percentage: 100,
      });
    }
  };

  const handleRemoveImage = (index: number) => {
    const updatedImages = images.filter((_, i) => i !== index);
    onChange(updatedImages);
  };

  const handleUpdateImage = (index: number, field: keyof StoryImage, value: any) => {
    const updatedImages = images.map((img, i) => (i === index ? { ...img, [field]: value } : img));
    onChange(updatedImages);
  };

  const sortedImages = [...images].sort((a, b) => {
    if (a.page_number !== b.page_number) {
      return a.page_number - b.page_number;
    }
    return (a.display_order || 0) - (b.display_order || 0);
  });

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Story Images
      </Typography>

      {/* Existing Images */}
      {sortedImages.length > 0 && (
        <Stack spacing={2} sx={{ mb: 3 }}>
          {sortedImages.map((image, index) => (
            <Card key={index} variant="outlined">
              <CardContent>
                <Stack spacing={2}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Typography variant="subtitle2">
                      Image {index + 1} - Page {image.page_number} ({image.position})
                    </Typography>
                    <IconButton color="error" size="small" onClick={() => handleRemoveImage(index)}>
                      <Iconify icon="solar:trash-bin-trash-bold" />
                    </IconButton>
                  </Stack>

                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <TextField
                      label="Image URL"
                      value={image.image_url}
                      onChange={(e) => handleUpdateImage(index, 'image_url', e.target.value)}
                      fullWidth
                      size="small"
                    />
                    <TextField
                      label="Page Number"
                      type="number"
                      value={image.page_number}
                      onChange={(e) =>
                        handleUpdateImage(index, 'page_number', parseInt(e.target.value, 10))
                      }
                      inputProps={{ min: 1, max: maxPages }}
                      sx={{ width: { xs: '100%', sm: 150 } }}
                      size="small"
                    />
                  </Stack>

                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <FormControl size="small" sx={{ width: { xs: '100%', sm: 180 } }}>
                      <InputLabel>Position</InputLabel>
                      <Select
                        value={image.position}
                        onChange={(e) =>
                          handleUpdateImage(index, 'position', e.target.value as ImagePosition)
                        }
                        label="Position"
                      >
                        <MenuItem value={ImagePosition.TOP}>Top</MenuItem>
                        <MenuItem value={ImagePosition.MIDDLE}>Middle</MenuItem>
                        <MenuItem value={ImagePosition.BOTTOM}>Bottom</MenuItem>
                        <MenuItem value={ImagePosition.FULL}>Full Page</MenuItem>
                      </Select>
                    </FormControl>

                    <TextField
                      label="Display Order"
                      type="number"
                      value={image.display_order || 0}
                      onChange={(e) =>
                        handleUpdateImage(index, 'display_order', parseInt(e.target.value, 10))
                      }
                      inputProps={{ min: 0 }}
                      sx={{ width: { xs: '100%', sm: 150 } }}
                      size="small"
                    />

                    <TextField
                      label="Width %"
                      type="number"
                      value={image.width_percentage || 100}
                      onChange={(e) =>
                        handleUpdateImage(index, 'width_percentage', parseInt(e.target.value, 10))
                      }
                      inputProps={{ min: 1, max: 100 }}
                      sx={{ width: { xs: '100%', sm: 120 } }}
                      size="small"
                    />
                  </Stack>

                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <TextField
                      label="Alt Text (Accessibility)"
                      value={image.alt_text || ''}
                      onChange={(e) => handleUpdateImage(index, 'alt_text', e.target.value)}
                      fullWidth
                      size="small"
                    />
                    <TextField
                      label="Caption (Optional)"
                      value={image.caption || ''}
                      onChange={(e) => handleUpdateImage(index, 'caption', e.target.value)}
                      fullWidth
                      size="small"
                    />
                  </Stack>

                  {/* Image Preview */}
                  {image.image_url && (
                    <Box
                      component="img"
                      src={image.image_url}
                      alt={image.alt_text || 'Preview'}
                      sx={{
                        width: `${image.width_percentage || 100}%`,
                        maxHeight: 200,
                        objectFit: 'contain',
                        borderRadius: 1,
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                      onError={(e: any) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  )}
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

      {/* Add New Image Form */}
      <Card variant="outlined" sx={{ bgcolor: 'background.neutral' }}>
        <CardContent>
          <Typography variant="subtitle2" sx={{ mb: 2 }}>
            Add New Image
          </Typography>

          <Stack spacing={2}>
            <TextField
              label="Image URL"
              value={newImage.image_url}
              onChange={(e) => setNewImage({ ...newImage, image_url: e.target.value })}
              fullWidth
              size="small"
              placeholder="https://example.com/image.jpg"
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="Page Number"
                type="number"
                value={newImage.page_number}
                onChange={(e) =>
                  setNewImage({ ...newImage, page_number: parseInt(e.target.value, 10) })
                }
                inputProps={{ min: 1, max: maxPages }}
                sx={{ width: { xs: '100%', sm: 150 } }}
                size="small"
              />

              <FormControl size="small" sx={{ width: { xs: '100%', sm: 180 } }}>
                <InputLabel>Position</InputLabel>
                <Select
                  value={newImage.position}
                  onChange={(e) =>
                    setNewImage({ ...newImage, position: e.target.value as ImagePosition })
                  }
                  label="Position"
                >
                  <MenuItem value={ImagePosition.TOP}>Top</MenuItem>
                  <MenuItem value={ImagePosition.MIDDLE}>Middle</MenuItem>
                  <MenuItem value={ImagePosition.BOTTOM}>Bottom</MenuItem>
                  <MenuItem value={ImagePosition.FULL}>Full Page</MenuItem>
                </Select>
                <FormHelperText>Position on page</FormHelperText>
              </FormControl>

              <TextField
                label="Display Order"
                type="number"
                value={newImage.display_order}
                onChange={(e) =>
                  setNewImage({ ...newImage, display_order: parseInt(e.target.value, 10) })
                }
                inputProps={{ min: 0 }}
                sx={{ width: { xs: '100%', sm: 150 } }}
                size="small"
              />

              <TextField
                label="Width %"
                type="number"
                value={newImage.width_percentage}
                onChange={(e) =>
                  setNewImage({ ...newImage, width_percentage: parseInt(e.target.value, 10) })
                }
                inputProps={{ min: 1, max: 100 }}
                sx={{ width: { xs: '100%', sm: 120 } }}
                size="small"
              />
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="Alt Text (Accessibility)"
                value={newImage.alt_text}
                onChange={(e) => setNewImage({ ...newImage, alt_text: e.target.value })}
                fullWidth
                size="small"
              />
              <TextField
                label="Caption (Optional)"
                value={newImage.caption}
                onChange={(e) => setNewImage({ ...newImage, caption: e.target.value })}
                fullWidth
                size="small"
              />
            </Stack>

            <Button
              variant="outlined"
              startIcon={<Iconify icon="solar:check-circle-bold" />}
              onClick={handleAddImage}
              disabled={!newImage.image_url || !newImage.page_number || !newImage.position}
            >
              Add Image
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Box sx={{ mt: 2, p: 2, bgcolor: 'info.lighter', borderRadius: 1 }}>
        <Typography variant="caption" color="info.darker">
          <strong>💡 Tips:</strong>
          <br />• <strong>Position:</strong> Top (header), Middle (inline with text), Bottom
          (footer), Full (entire page)
          <br />• <strong>Display Order:</strong> Use when multiple images are on the same page (0,
          1, 2...)
          <br />• <strong>Width %:</strong> Control image width (1-100%)
          <br />• <strong>Alt Text:</strong> Important for accessibility and screen readers
        </Typography>
      </Box>
    </Box>
  );
}
