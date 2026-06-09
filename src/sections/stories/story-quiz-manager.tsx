import type { StoryQuiz, CorrectAnswer } from 'src/types/story.types';

import { useState } from 'react';

import {
  Box,
  Card,
  Stack,
  Button,
  TextField,
  Typography,
  IconButton,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  FormLabel,
  Divider,
  Alert,
} from '@mui/material';

import { Iconify } from 'src/components/iconify';

import { StoryQuizBulkDialog } from './story-quiz-bulk-dialog';

interface StoryQuizManagerProps {
  quizzes: StoryQuiz[];
  onChange: (quizzes: StoryQuiz[]) => void;
}

export function StoryQuizManager({ quizzes, onChange }: StoryQuizManagerProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [bulkOpen, setBulkOpen] = useState(false);

  const handleBulkImport = (newQuizzes: StoryQuiz[]) => {
    onChange([...quizzes, ...newQuizzes]);
  };

  const handleAddQuiz = () => {
    const newQuiz: StoryQuiz = {
      question: '',
      option_a: '',
      option_b: '',
      option_c: '',
      option_d: '',
      correct_answer: 'A' as CorrectAnswer,
      display_order: quizzes.length + 1,
      points_reward: 1,
      explanation: '',
    };

    onChange([...quizzes, newQuiz]);
    setExpandedIndex(quizzes.length); // Expand the newly added quiz
  };

  const handleRemoveQuiz = (index: number) => {
    const updatedQuizzes = quizzes.filter((_, i) => i !== index);
    // Update display_order for remaining quizzes
    const reorderedQuizzes = updatedQuizzes.map((quiz, i) => ({
      ...quiz,
      display_order: i + 1,
    }));
    onChange(reorderedQuizzes);
    setExpandedIndex(null);
  };

  const handleQuizChange = (index: number, field: keyof StoryQuiz, value: any) => {
    const updatedQuizzes = [...quizzes];
    updatedQuizzes[index] = {
      ...updatedQuizzes[index],
      [field]: value,
    };
    onChange(updatedQuizzes);
  };

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Box>
          <Typography variant="subtitle1" fontWeight={600}>
            Quiz Questions
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Add multiple-choice questions for premium stories
          </Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<Iconify icon="solar:documents-bold" />}
            onClick={() => setBulkOpen(true)}
            size="small"
          >
            Add in Bulk
          </Button>
          <Button
            variant="outlined"
            startIcon={<Iconify icon="mingcute:add-line" />}
            onClick={handleAddQuiz}
            size="small"
          >
            Add Question
          </Button>
        </Stack>
      </Box>

      {quizzes.length === 0 ? (
        <Alert severity="info" icon={<Iconify icon="solar:eye-bold" />}>
          No quiz questions added yet. Click &quot;Add Question&quot; to create your first quiz
          question.
        </Alert>
      ) : (
        <Stack spacing={2}>
          {quizzes.map((quiz, index) => (
            <Card key={index} variant="outlined" sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Typography variant="subtitle2" fontWeight={600}>
                      Question {index + 1}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      ({quiz.points_reward || 1} points)
                    </Typography>
                  </Box>
                  {!expandedIndex || expandedIndex !== index ? (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {quiz.question || 'Empty question - click to edit'}
                    </Typography>
                  ) : null}
                </Box>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <IconButton
                    size="small"
                    onClick={() => toggleExpand(index)}
                    color={expandedIndex === index ? 'primary' : 'default'}
                  >
                    <Iconify
                      icon={
                        expandedIndex === index
                          ? 'eva:arrow-ios-upward-fill'
                          : 'eva:arrow-ios-downward-fill'
                      }
                    />
                  </IconButton>
                  <IconButton size="small" color="error" onClick={() => handleRemoveQuiz(index)}>
                    <Iconify icon="solar:trash-bin-trash-bold" />
                  </IconButton>
                </Box>
              </Box>

              {expandedIndex === index && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Stack spacing={2.5}>
                    {/* Question */}
                    <TextField
                      label="Question"
                      fullWidth
                      required
                      multiline
                      rows={2}
                      value={quiz.question}
                      onChange={(e) => handleQuizChange(index, 'question', e.target.value)}
                      placeholder="Enter your question here..."
                      helperText={`${quiz.question.length}/500 characters`}
                      inputProps={{ maxLength: 500 }}
                    />

                    {/* Options */}
                    <Box>
                      <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                        Answer Options
                      </Typography>
                      <Stack spacing={1.5}>
                        {(['A', 'B', 'C', 'D'] as const).map((option) => (
                          <TextField
                            key={option}
                            label={`Option ${option}`}
                            fullWidth
                            required
                            value={quiz[`option_${option.toLowerCase()}` as keyof StoryQuiz] || ''}
                            onChange={(e) =>
                              handleQuizChange(
                                index,
                                `option_${option.toLowerCase()}` as keyof StoryQuiz,
                                e.target.value
                              )
                            }
                            placeholder={`Enter option ${option}...`}
                            inputProps={{ maxLength: 200 }}
                            size="small"
                          />
                        ))}
                      </Stack>
                    </Box>

                    {/* Correct Answer */}
                    <FormControl component="fieldset">
                      <FormLabel component="legend">
                        <Typography variant="caption" color="text.secondary">
                          Correct Answer *
                        </Typography>
                      </FormLabel>
                      <RadioGroup
                        row
                        value={quiz.correct_answer}
                        onChange={(e) =>
                          handleQuizChange(index, 'correct_answer', e.target.value as CorrectAnswer)
                        }
                      >
                        {(['A', 'B', 'C', 'D'] as const).map((option) => (
                          <FormControlLabel
                            key={option}
                            value={option}
                            control={<Radio size="small" />}
                            label={option}
                          />
                        ))}
                      </RadioGroup>
                    </FormControl>

                    {/* Points Reward and Display Order */}
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                      <TextField
                        label="Points Reward"
                        type="number"
                        fullWidth
                        value={quiz.points_reward || 1}
                        onChange={(e) =>
                          handleQuizChange(index, 'points_reward', parseInt(e.target.value, 10))
                        }
                        inputProps={{ min: 1, max: 100 }}
                        size="small"
                        helperText="Points for correct answer"
                      />
                      <TextField
                        label="Display Order"
                        type="number"
                        fullWidth
                        value={quiz.display_order ?? index + 1}
                        onChange={(e) =>
                          handleQuizChange(index, 'display_order', parseInt(e.target.value, 10))
                        }
                        inputProps={{ min: 1 }}
                        size="small"
                        helperText="Order in quiz sequence"
                      />
                    </Stack>

                    {/* Explanation */}
                    <TextField
                      label="Explanation (Optional)"
                      fullWidth
                      multiline
                      rows={2}
                      value={quiz.explanation || ''}
                      onChange={(e) => handleQuizChange(index, 'explanation', e.target.value)}
                      placeholder="Provide an explanation for the correct answer..."
                      helperText="Shown to students after they answer"
                      size="small"
                    />
                  </Stack>
                </>
              )}
            </Card>
          ))}
        </Stack>
      )}

      <StoryQuizBulkDialog
        open={bulkOpen}
        onClose={() => setBulkOpen(false)}
        existingCount={quizzes.length}
        onImport={handleBulkImport}
      />
    </Box>
  );
}
