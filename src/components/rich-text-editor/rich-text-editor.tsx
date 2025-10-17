import 'react-quill-new/dist/quill.snow.css';

import { useMemo } from 'react';
import ReactQuill from 'react-quill-new';

import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import FormHelperText from '@mui/material/FormHelperText';

// ----------------------------------------------------------------------

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: boolean;
  helperText?: string;
  maxLength?: number;
  showCharCount?: boolean;
  height?: number | string;
  readOnly?: boolean;
  required?: boolean;
  toolbar?: 'full' | 'minimal' | 'simple';
}

// Custom styled wrapper
const EditorWrapper = styled(Box, {
  shouldForwardProp: (prop) => !['error', 'editorHeight'].includes(prop as string),
})<{ error?: boolean; editorHeight?: number | string }>(({ theme, error, editorHeight }) => ({
  '& .quill': {
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${error ? theme.palette.error.main : theme.palette.divider}`,
    transition: 'border-color 0.2s',

    '&:hover': {
      borderColor: error ? theme.palette.error.main : theme.palette.text.primary,
    },

    '&:focus-within': {
      borderColor: error ? theme.palette.error.main : theme.palette.primary.main,
      borderWidth: 2,
    },
  },

  '& .ql-toolbar': {
    backgroundColor: theme.palette.background.neutral,
    borderTopLeftRadius: theme.shape.borderRadius,
    borderTopRightRadius: theme.shape.borderRadius,
    borderBottom: `1px solid ${theme.palette.divider}`,
  },

  '& .ql-container': {
    borderBottomLeftRadius: theme.shape.borderRadius,
    borderBottomRightRadius: theme.shape.borderRadius,
    fontSize: '1rem',
    fontFamily: theme.typography.fontFamily,
  },

  '& .ql-editor': {
    minHeight: editorHeight || 200,
    maxHeight: typeof editorHeight === 'number' ? editorHeight + 100 : 'auto',
    overflowY: 'auto',
    padding: theme.spacing(2),

    '&.ql-blank::before': {
      color: theme.palette.text.disabled,
      fontStyle: 'normal',
    },
  },

  '& .ql-editor p': {
    marginBottom: theme.spacing(1),
  },

  '& .ql-editor h1, & .ql-editor h2, & .ql-editor h3': {
    fontWeight: 600,
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(1),
  },
}));

// Toolbar configurations
const toolbarConfigs = {
  full: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    [{ indent: '-1' }, { indent: '+1' }],
    [{ align: [] }],
    ['blockquote', 'code-block'],
    [{ color: [] }, { background: [] }],
    ['link'],
    ['clean'],
  ],
  minimal: [
    ['bold', 'italic', 'underline'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link'],
    ['clean'],
  ],
  simple: [['bold', 'italic'], [{ list: 'bullet' }]],
};

// ----------------------------------------------------------------------

export function RichTextEditor({
  value,
  onChange,
  placeholder = 'Write something...',
  label,
  error = false,
  helperText,
  maxLength,
  showCharCount = false,
  height = 200,
  readOnly = false,
  required = false,
  toolbar = 'full',
}: RichTextEditorProps) {
  // Calculate character count (strip HTML tags)
  const stripHtml = (html: string): string => {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const charCount = useMemo(() => stripHtml(value).length, [value]);

  const modules = useMemo(
    () => ({
      toolbar: readOnly ? false : toolbarConfigs[toolbar],
      clipboard: {
        matchVisual: false,
      },
    }),
    [readOnly, toolbar]
  );

  const formats = [
    'header',
    'bold',
    'italic',
    'underline',
    'strike',
    'list',
    'bullet',
    'indent',
    'align',
    'blockquote',
    'code-block',
    'color',
    'background',
    'link',
  ];

  const handleChange = (content: string) => {
    // Enforce max length if specified
    if (maxLength) {
      const textContent = stripHtml(content);
      if (textContent.length > maxLength) {
        return; // Don't update if exceeds max length
      }
    }
    onChange(content);
  };

  return (
    <Box>
      {label && (
        <Typography
          variant="body2"
          sx={{
            mb: 1,
            fontWeight: 500,
            color: error ? 'error.main' : 'text.primary',
          }}
        >
          {label}
          {required && (
            <Typography component="span" color="error.main" sx={{ ml: 0.5 }}>
              *
            </Typography>
          )}
        </Typography>
      )}

      <EditorWrapper error={error} editorHeight={height}>
        <ReactQuill
          theme="snow"
          value={value}
          onChange={handleChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
          readOnly={readOnly}
        />
      </EditorWrapper>

      {(helperText || showCharCount) && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mt: 0.5,
            px: 1.5,
          }}
        >
          {helperText && (
            <FormHelperText error={error} sx={{ m: 0 }}>
              {helperText}
            </FormHelperText>
          )}
          {showCharCount && (
            <Typography
              variant="caption"
              sx={{
                color: maxLength && charCount > maxLength ? 'error.main' : 'text.secondary',
                ml: 'auto',
              }}
            >
              {charCount}
              {maxLength && ` / ${maxLength}`}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
}
