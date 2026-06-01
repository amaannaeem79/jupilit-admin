import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { HERO_STORIES_1 } from '../hero-stories';

import type { HeroStory } from '../hero-stories';

// ----------------------------------------------------------------------
// A pure-CSS phone device frame wrapping a stylised Jupilit app screen.
// The story list uses real Jupilit stories (cover image + age group).
// ----------------------------------------------------------------------

type PhoneMockupProps = {
  stories?: HeroStory[];
  greeting?: string;
  sub?: string;
  agePrefix?: string;
  width?: number;
  sx?: object;
};

export function PhoneMockup({
  stories = HERO_STORIES_1,
  greeting = 'Halo, Kawan! 👋',
  sub = 'Ayo lanjut membaca',
  agePrefix = 'Usia',
  width = 280,
  sx,
}: PhoneMockupProps) {
  return (
    <Box
      sx={[
        {
          width,
          aspectRatio: '9 / 19',
          borderRadius: '40px',
          p: 1.2,
          bgcolor: '#111',
          boxShadow: '0 40px 80px -24px rgba(20,20,40,0.5), 0 0 0 2px rgba(255,255,255,0.06) inset',
          position: 'relative',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {/* notch */}
      <Box
        sx={{
          position: 'absolute',
          top: 14,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 96,
          height: 22,
          borderRadius: 999,
          bgcolor: '#111',
          zIndex: 2,
        }}
      />
      {/* screen */}
      <Box
        sx={{
          height: '100%',
          borderRadius: '32px',
          overflow: 'hidden',
          bgcolor: '#F8F9FA',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* app header */}
        <Box
          sx={{
            background: `linear-gradient(135deg, ${BRAND.pink} 0%, ${BRAND.pinkDark} 100%)`,
            color: '#fff',
            pt: 4,
            pb: 2.5,
            px: 2,
          }}
        >
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Box
              component="img"
              src="/assets/logo512.png"
              alt="Jupilit"
              sx={{ height: 26, filter: 'brightness(0) invert(1)' }}
            />
            <Box
              sx={{
                px: 1.2,
                py: 0.4,
                borderRadius: 999,
                bgcolor: alpha('#fff', 0.22),
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              🔥 7
            </Box>
          </Stack>
          <Typography sx={{ mt: 1.5, fontWeight: 800, fontSize: 18 }}>{greeting}</Typography>
          <Typography sx={{ fontSize: 12, opacity: 0.9 }}>{sub}</Typography>
        </Box>

        {/* story cards */}
        <Stack spacing={1.4} sx={{ p: 1.6, flex: 1, overflow: 'hidden' }}>
          {stories.slice(0, 4).map((story) => (
            <Box
              key={story.title}
              sx={{
                borderRadius: 3,
                p: 1.4,
                height: 64,
                display: 'flex',
                alignItems: 'center',
                gap: 1.2,
                bgcolor: '#fff',
                boxShadow: '0 6px 16px -8px rgba(0,0,0,0.18)',
              }}
            >
              <Box
                component="img"
                src={story.img}
                alt={story.title}
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2,
                  flexShrink: 0,
                  objectFit: 'cover',
                }}
              />
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{ fontWeight: 800, fontSize: 13, color: BRAND.ink, lineHeight: 1.2 }}
                  noWrap
                >
                  {story.title}
                </Typography>
                <Typography sx={{ fontSize: 11, color: BRAND.muted }}>
                  {agePrefix} {story.age}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>

        {/* bottom nav */}
        <Stack
          direction="row"
          justifyContent="space-around"
          sx={{ py: 1.2, borderTop: '1px solid #eee', bgcolor: '#fff', fontSize: 18 }}
        >
          <span>🏠</span>
          <span>📚</span>
          <span>🎮</span>
          <span>🏆</span>
        </Stack>
      </Box>
    </Box>
  );
}
