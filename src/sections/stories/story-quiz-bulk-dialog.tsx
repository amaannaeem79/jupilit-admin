import type { StoryQuiz } from 'src/types/story.types';

import { useMemo, useState } from 'react';

import {
  Box,
  Card,
  Chip,
  Stack,
  Alert,
  Button,
  Dialog,
  Divider,
  Tooltip,
  TextField,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { Iconify } from 'src/components/iconify';

import { parseBulkQuizText } from './quiz-bulk-parser';

const SAMPLE_PLACEHOLDER = `1. Mengapa Si Tajam-Duri langsung menggulung tubuhnya saat melihat Jaguar Belang?
A. Karena ia ingin tidur
B. Karena itu cara ia melindungi dirinya
C. Karena ia ingin bermain
D. Karena ia ingin berenang
Jawaban: B
2. Pertanyaan berikutnya?
A. Pilihan A
B. Pilihan B
C. Pilihan C
D. Pilihan D
Jawaban: C`;

interface StoryQuizBulkDialogProps {
  open: boolean;
  onClose: () => void;
  /** Number of questions already added — used to continue display_order. */
  existingCount: number;
  /** Called with the newly parsed (valid) questions, mapped to StoryQuiz. */
  onImport: (quizzes: StoryQuiz[]) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function StoryQuizBulkDialog({
  open,
  onClose,
  existingCount,
  onImport,
}: StoryQuizBulkDialogProps) {
  const [text, setText] = useState('');

  const result = useMemo(() => parseBulkQuizText(text), [text]);

  const hasInput = text.trim().length > 0;

  const handleClose = () => {
    setText('');
    onClose();
  };

  const handleImport = () => {
    const validItems = result.items.filter((item) => item.isValid);
    const quizzes: StoryQuiz[] = validItems.map((item, i) => ({
      ...item.quiz,
      display_order: existingCount + i + 1,
      points_reward: 1,
    }));

    onImport(quizzes);
    setText('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Iconify icon="solar:document-add-bold" width={24} />
        <Box>
          <Typography variant="h6">Add Questions in Bulk</Typography>
          <Typography variant="caption" color="text.secondary">
            Paste your questions and they will be mapped automatically
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          divider={<Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />}
          sx={{ minHeight: { md: 460 } }}
        >
          {/* LEFT: paste area */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="subtitle2">Paste Questions</Typography>
              {hasInput && (
                <Tooltip title="Clear">
                  <Button
                    size="small"
                    color="inherit"
                    startIcon={<Iconify icon="solar:eraser-bold" />}
                    onClick={() => setText('')}
                  >
                    Clear
                  </Button>
                </Tooltip>
              )}
            </Box>
            <TextField
              fullWidth
              multiline
              minRows={16}
              maxRows={20}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={SAMPLE_PLACEHOLDER}
              sx={{
                flex: 1,
                '& .MuiInputBase-root': { fontFamily: 'monospace', fontSize: 13, alignItems: 'flex-start' },
              }}
            />
            <Alert severity="info" icon={<Iconify icon="solar:info-circle-bold" />} sx={{ mt: 1.5 }}>
              <Typography variant="caption">
                Format: a numbered question, options <b>A–D</b>, then the answer line (
                <b>Jawaban: B</b> or <b>Answer: B</b>).
              </Typography>
            </Alert>
          </Box>

          {/* RIGHT: live preview */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="subtitle2">Preview</Typography>
              {(result.items.length > 0 || result.globalIssues.length > 0) && (
                <Stack direction="row" spacing={1}>
                  {result.validCount > 0 && (
                    <Chip size="small" color="success" label={`${result.validCount} valid`} />
                  )}
                  {result.invalidCount > 0 && (
                    <Chip size="small" color="error" label={`${result.invalidCount} need fixing`} />
                  )}
                  {result.globalIssues.length > 0 && (
                    <Chip
                      size="small"
                      color="warning"
                      label={`${result.globalIssues.length} skipped line${result.globalIssues.length > 1 ? 's' : ''}`}
                    />
                  )}
                </Stack>
              )}
            </Box>

            <Box
              sx={{
                flex: 1,
                overflowY: 'auto',
                maxHeight: { md: 420 },
                pr: 0.5,
              }}
            >
              {!hasInput ? (
                <Alert severity="info" icon={<Iconify icon="solar:eye-bold" />}>
                  The parsed questions will appear here as you paste.
                </Alert>
              ) : (
                <Stack spacing={1.5}>
                  {/* Lines that couldn't be attached to any question. */}
                  {result.globalIssues.length > 0 && (
                    <Alert severity="warning" icon={<Iconify icon="solar:danger-triangle-bold" />}>
                      <Typography variant="caption" fontWeight={600} display="block" mb={0.5}>
                        Some lines were skipped:
                      </Typography>
                      <Stack spacing={0.25}>
                        {result.globalIssues.map((issue) => (
                          <Typography key={issue.lineNumber} variant="caption" display="block">
                            • Line {issue.lineNumber} (&quot;{issue.text}&quot;): {issue.message}
                          </Typography>
                        ))}
                      </Stack>
                    </Alert>
                  )}

                  {/* Nothing usable parsed — explain the expected format. */}
                  {result.isEmpty && (
                    <Alert severity="error" icon={<Iconify icon="solar:info-circle-bold" />}>
                      <Typography variant="caption" fontWeight={600} display="block" mb={0.5}>
                        No questions detected.
                      </Typography>
                      <Typography variant="caption" display="block">
                        Each question must start with a number, followed by options A–D and an
                        answer line. For example:
                      </Typography>
                      <Box
                        component="pre"
                        sx={{
                          mt: 0.5,
                          p: 1,
                          borderRadius: 1,
                          bgcolor: 'background.neutral',
                          fontSize: 11,
                          whiteSpace: 'pre-wrap',
                          fontFamily: 'monospace',
                        }}
                      >
                        {'1. Your question?\nA. First option\nB. Second option\nC. Third option\nD. Fourth option\nJawaban: B'}
                      </Box>
                    </Alert>
                  )}

                  {result.items.map((item) => (
                    <Card
                      key={item.index}
                      variant="outlined"
                      sx={{
                        p: 1.5,
                        borderColor: item.isValid ? 'divider' : 'error.light',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
                        <Iconify
                          icon={item.isValid ? 'solar:check-circle-bold' : 'solar:danger-triangle-bold'}
                          width={18}
                          sx={{ color: item.isValid ? 'success.main' : 'error.main', flexShrink: 0 }}
                        />
                        <Typography variant="subtitle2">
                          Question {existingCount + item.index + 1}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                          from line {item.lineNumber}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {item.quiz.question || (
                          <em style={{ opacity: 0.6 }}>(no question text)</em>
                        )}
                      </Typography>
                      <Stack spacing={0.5}>
                        {OPTION_LETTERS.map((letter) => {
                          const value =
                            item.quiz[`option_${letter.toLowerCase()}` as keyof typeof item.quiz];
                          const isCorrect = item.quiz.correct_answer === letter;
                          return (
                            <Box
                              key={letter}
                              sx={{
                                display: 'flex',
                                gap: 1,
                                alignItems: 'center',
                                px: 1,
                                py: 0.5,
                                borderRadius: 1,
                                bgcolor: isCorrect ? 'success.lighter' : 'transparent',
                              }}
                            >
                              <Typography
                                variant="caption"
                                fontWeight={700}
                                sx={{ color: isCorrect ? 'success.dark' : 'text.secondary' }}
                              >
                                {letter}.
                              </Typography>
                              <Typography
                                variant="caption"
                                sx={{ color: value ? 'text.primary' : 'error.main' }}
                              >
                                {(value as string) || '(missing)'}
                              </Typography>
                              {isCorrect && (
                                <Chip
                                  size="small"
                                  color="success"
                                  label="Correct"
                                  sx={{ height: 18, ml: 'auto' }}
                                />
                              )}
                            </Box>
                          );
                        })}
                      </Stack>
                      {item.errors.length > 0 && (
                        <Alert
                          severity="error"
                          icon={<Iconify icon="solar:danger-triangle-bold" />}
                          sx={{ mt: 1, py: 0.25 }}
                        >
                          <Typography variant="caption" fontWeight={600} display="block">
                            Fix before importing:
                          </Typography>
                          <Stack spacing={0.25}>
                            {item.errors.map((error) => (
                              <Typography key={error} variant="caption" display="block">
                                • {error}
                              </Typography>
                            ))}
                          </Stack>
                        </Alert>
                      )}
                      {item.warnings.length > 0 && (
                        <Alert
                          severity="warning"
                          icon={<Iconify icon="solar:info-circle-bold" />}
                          sx={{ mt: 1, py: 0.25 }}
                        >
                          <Stack spacing={0.25}>
                            {item.warnings.map((warning) => (
                              <Typography key={warning} variant="caption" display="block">
                                • {warning}
                              </Typography>
                            ))}
                          </Stack>
                        </Alert>
                      )}
                    </Card>
                  ))}
                </Stack>
              )}
            </Box>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'space-between' }}>
        <Typography variant="caption" color="text.secondary" sx={{ pl: 1 }}>
          {result.invalidCount > 0
            ? `${result.invalidCount} question${result.invalidCount > 1 ? 's' : ''} with errors will be skipped.`
            : ''}
        </Typography>
        <Box>
          <Button color="inherit" onClick={handleClose} sx={{ mr: 1 }}>
            Cancel
          </Button>
          <Button
          variant="contained"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={handleImport}
          disabled={result.validCount === 0}
        >
            {result.validCount > 0
              ? `Add ${result.validCount} Question${result.validCount > 1 ? 's' : ''}`
              : 'Add Questions'}
          </Button>
        </Box>
      </DialogActions>
    </Dialog>
  );
}
