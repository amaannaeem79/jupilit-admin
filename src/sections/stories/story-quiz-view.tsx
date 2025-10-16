import type { StoryQuiz } from 'src/types/story.types';

import { Box, Card, Typography, Chip, Stack, Divider } from '@mui/material';

import { Iconify } from 'src/components/iconify';

interface StoryQuizViewProps {
  quizzes: StoryQuiz[];
}

export function StoryQuizView({ quizzes }: StoryQuizViewProps) {
  if (!quizzes || quizzes.length === 0) {
    return null;
  }

  // Sort by display_order
  const sortedQuizzes = [...quizzes].sort(
    (a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)
  );

  const getOptionLabel = (option: string): string => {
    const labels: Record<string, string> = {
      A: 'A',
      B: 'B',
      C: 'C',
      D: 'D',
    };
    return labels[option] || option;
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <Iconify icon="solar:eye-bold" width={20} />
        <Typography variant="subtitle2" fontWeight={600}>
          Quiz Questions ({quizzes.length})
        </Typography>
      </Box>

      <Stack spacing={2.5}>
        {sortedQuizzes.map((quiz, index) => (
          <Card
            key={quiz.id || index}
            variant="outlined"
            sx={{
              p: 2.5,
              bgcolor: 'background.neutral',
              borderColor: 'divider',
            }}
          >
            {/* Question Header */}
            <Box
              sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}
            >
              <Box>
                <Typography variant="subtitle2" fontWeight={600} color="primary" gutterBottom>
                  Question {index + 1}
                </Typography>
                <Typography variant="body1" fontWeight={500} sx={{ mb: 1.5 }}>
                  {quiz.question}
                </Typography>
              </Box>
              <Chip
                label={`${quiz.points_reward || 5} pts`}
                color="success"
                size="small"
                sx={{ fontWeight: 600 }}
              />
            </Box>

            {/* Options */}
            <Stack spacing={1.5} sx={{ mb: 2 }}>
              {(['A', 'B', 'C', 'D'] as const).map((option) => {
                const optionKey = `option_${option.toLowerCase()}` as keyof StoryQuiz;
                const optionValue = quiz[optionKey] as string;
                const isCorrect = quiz.correct_answer === option;

                return (
                  <Box
                    key={option}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      p: 1.5,
                      bgcolor: isCorrect ? 'success.lighter' : 'background.paper',
                      borderRadius: 1,
                      border: '1px solid',
                      borderColor: isCorrect ? 'success.main' : 'divider',
                    }}
                  >
                    <Box
                      sx={{
                        minWidth: 32,
                        height: 32,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '50%',
                        bgcolor: isCorrect ? 'success.main' : 'background.neutral',
                        color: isCorrect ? 'white' : 'text.primary',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                      }}
                    >
                      {getOptionLabel(option)}
                    </Box>
                    <Typography variant="body2" sx={{ flex: 1, fontWeight: isCorrect ? 600 : 400 }}>
                      {optionValue}
                    </Typography>
                    {isCorrect && (
                      <Iconify icon="solar:share-bold" width={20} sx={{ color: 'success.main' }} />
                    )}
                  </Box>
                );
              })}
            </Stack>

            {/* Explanation */}
            {quiz.explanation && (
              <>
                <Divider sx={{ my: 2 }} />
                <Box
                  sx={{
                    display: 'flex',
                    gap: 1.5,
                    p: 1.5,
                    bgcolor: 'info.lighter',
                    borderRadius: 1,
                  }}
                >
                  <Iconify
                    icon="solar:eye-bold"
                    width={20}
                    sx={{ color: 'info.main', flexShrink: 0, mt: 0.25 }}
                  />
                  <Box>
                    <Typography
                      variant="caption"
                      fontWeight={600}
                      color="info.dark"
                      display="block"
                    >
                      Explanation
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      {quiz.explanation}
                    </Typography>
                  </Box>
                </Box>
              </>
            )}
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
