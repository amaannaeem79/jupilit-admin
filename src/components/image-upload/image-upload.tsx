import { useRef, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import { alpha } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type ImageUploadProps = {
  value?: string; // Current image URL
  onChange?: (url: string) => void;
  onFileSelect?: (file: File) => void; // Callback when file is selected
  onUpload?: (file: File) => Promise<string>; // Upload handler that returns URL
  onRemove?: () => void; // Callback when image is removed
  label?: string;
  helperText?: string;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
  maxSizeMB?: number;
  acceptedFormats?: string[];
  showPreview?: boolean;
  previewSize?: number;
  requiredWidth?: number; // Exact required width in pixels
  requiredHeight?: number; // Exact required height in pixels
  onValidationError?: (error: string | null) => void; // Callback for validation errors
};

export function ImageUpload({
  value,
  onChange,
  onFileSelect,
  onUpload,
  onRemove,
  label = 'Upload Image',
  helperText,
  error = false,
  disabled = false,
  required = false,
  maxSizeMB = 5,
  acceptedFormats = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  showPreview = true,
  previewSize = 200,
  requiredWidth,
  requiredHeight,
  onValidationError,
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>(value || '');
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Sync preview with value prop when it changes (e.g., when form is reset with new story data)
  useEffect(() => {
    // Only update if value changes and we don't have a locally selected file
    if (!selectedFile) {
      setPreview(value || '');
    }
  }, [value, selectedFile]);

  const handleFileSelect = (file: File) => {
    console.log('📁 ImageUpload: File selected', {
      name: file.name,
      size: file.size,
      type: file.type,
    });

    // Validate file type
    if (!acceptedFormats.includes(file.type)) {
      const errorMsg = `Invalid file format. Please upload one of: ${acceptedFormats.map((f) => f.split('/')[1]).join(', ')}`;
      setUploadError(errorMsg);
      onValidationError?.(errorMsg);
      return;
    }

    // Validate file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSizeMB) {
      const errorMsg = `File size must be less than ${maxSizeMB}MB`;
      setUploadError(errorMsg);
      onValidationError?.(errorMsg);
      return;
    }

    // Validate image dimensions if required
    if (requiredWidth || requiredHeight) {
      const img = new Image();
      img.onload = () => {
        const width = img.naturalWidth;
        const height = img.naturalHeight;
        
        console.log('📐 Image dimensions:', { width, height, requiredWidth, requiredHeight });
        
        if (requiredWidth && requiredHeight && (width !== requiredWidth || height !== requiredHeight)) {
          const errorMsg = `Image must be exactly ${requiredWidth}x${requiredHeight} pixels. Your image is ${width}x${height} pixels.`;
          setUploadError(errorMsg);
          onValidationError?.(errorMsg);
          return;
        }
        if (requiredWidth && width !== requiredWidth) {
          const errorMsg = `Image width must be exactly ${requiredWidth} pixels. Your image is ${width} pixels wide.`;
          setUploadError(errorMsg);
          onValidationError?.(errorMsg);
          return;
        }
        if (requiredHeight && height !== requiredHeight) {
          const errorMsg = `Image height must be exactly ${requiredHeight} pixels. Your image is ${height} pixels tall.`;
          setUploadError(errorMsg);
          onValidationError?.(errorMsg);
          return;
        }
        
        // Dimensions are valid, proceed with file
        setUploadError(null);
        onValidationError?.(null);
        setSelectedFile(file);
        setPreview(URL.createObjectURL(file));
        
        // Notify parent
        if (onFileSelect) {
          console.log('📤 ImageUpload: Calling onFileSelect callback');
          onFileSelect(file);
        }
      };
      img.onerror = () => {
        const errorMsg = 'Failed to load image for dimension validation';
        setUploadError(errorMsg);
        onValidationError?.(errorMsg);
      };
      img.src = URL.createObjectURL(file);
      return; // Wait for async dimension check
    }

    // No dimension validation required
    setUploadError(null);
    onValidationError?.(null);
    setSelectedFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Notify parent
    if (onFileSelect) {
      console.log('📤 ImageUpload: Calling onFileSelect callback');
      onFileSelect(file);
    } else {
      console.log('⚠️ ImageUpload: No onFileSelect callback provided');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleUploadClick = async () => {
    if (!selectedFile || !onUpload) return;

    try {
      setUploading(true);
      setUploadError(null);
      const uploadedUrl = await onUpload(selectedFile);
      setPreview(uploadedUrl);
      if (onChange) {
        onChange(uploadedUrl);
      }
      setSelectedFile(null);
    } catch (err: any) {
      console.error('Upload failed:', err);
      setUploadError(err.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setSelectedFile(null);
    setPreview('');
    setUploadError(null);
    onValidationError?.(null);
    if (onChange) {
      onChange('');
    }
    if (onRemove) {
      onRemove();
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const hasImage = preview || value;
  const needsUpload = selectedFile && onUpload;

  return (
    <Box>
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedFormats.join(',')}
        onChange={handleInputChange}
        style={{ display: 'none' }}
        disabled={disabled}
      />

      <Stack spacing={1}>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {label}
          {required && (
            <Typography component="span" sx={{ color: 'error.main', ml: 0.5 }}>
              *
            </Typography>
          )}
        </Typography>

        {showPreview && hasImage && (
          <Card
            variant="outlined"
            sx={{
              p: 2,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              width: 'fit-content',
              borderColor: error ? 'error.main' : 'divider',
            }}
          >
            <Box
              component="img"
              src={preview || value}
              alt="Preview"
              sx={{
                width: previewSize,
                height: previewSize,
                objectFit: 'contain',
                borderRadius: 1,
              }}
            />
            <IconButton
              size="small"
              onClick={handleRemove}
              disabled={disabled || uploading}
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                bgcolor: 'background.paper',
                '&:hover': { bgcolor: 'error.lighter' },
              }}
            >
              <Iconify icon="solar:trash-bin-trash-bold" width={20} />
            </IconButton>
          </Card>
        )}

        <Card
          variant="outlined"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          sx={{
            p: 3,
            textAlign: 'center',
            cursor: disabled ? 'not-allowed' : 'pointer',
            borderStyle: 'dashed',
            borderWidth: 2,
            borderColor: dragActive ? 'primary.main' : error ? 'error.main' : 'divider',
            bgcolor: dragActive ? alpha('#919EAB', 0.08) : 'transparent',
            transition: 'all 0.2s',
            '&:hover': {
              borderColor: disabled ? 'divider' : 'primary.main',
              bgcolor: disabled ? 'transparent' : alpha('#919EAB', 0.08),
            },
          }}
        >
          <Stack spacing={2} alignItems="center">
            <Avatar
              sx={{
                width: 64,
                height: 64,
                bgcolor: 'primary.lighter',
                color: 'primary.main',
              }}
            >
              <Iconify icon="mingcute:add-line" width={32} sx={{}} />
            </Avatar>

            <Stack spacing={0.5}>
              <Typography variant="h6">
                {dragActive ? 'Drop image here' : 'Drag and drop or click to browse'}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Accepted formats:{' '}
                {acceptedFormats.map((f) => f.split('/')[1].toUpperCase()).join(', ')}
                <br />
                Max size: {maxSizeMB}MB
              </Typography>
            </Stack>

            <Button
              variant="contained"
              onClick={handleBrowseClick}
              disabled={disabled || uploading}
            >
              Browse Files
            </Button>

            {needsUpload && (
              <LoadingButton
                variant="outlined"
                color="primary"
                onClick={handleUploadClick}
                loading={uploading}
                fullWidth
              >
                Upload to S3
              </LoadingButton>
            )}
          </Stack>
        </Card>

        {(helperText || uploadError) && (
          <Typography
            variant="caption"
            sx={{ color: error || uploadError ? 'error.main' : 'text.secondary', px: 1.5 }}
          >
            {uploadError || helperText}
          </Typography>
        )}
      </Stack>
    </Box>
  );
}
