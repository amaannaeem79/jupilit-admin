import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { PhoneMockup } from './components/phone-mockup';
import { resolveLang, getLandingContent } from './config';
import { HERO_STORIES_1, HERO_STORIES_2 } from './hero-stories';
import { Float, Reveal, fadeUp, RevealItem } from './components/motion';

// ----------------------------------------------------------------------

function Blob({ color, sx }: { color: string; sx?: object }) {
  return (
    <Box
      aria-hidden
      sx={[
        {
          position: 'absolute',
          borderRadius: '50%',
          filter: 'blur(40px)',
          opacity: 0.5,
          background: color,
          pointerEvents: 'none',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  );
}

export function Hero() {
  const { i18n } = useTranslation();
  const c = getLandingContent(resolveLang(i18n.language)).hero;

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: '#fff',
        pt: { xs: 14, md: 20 },
        pb: { xs: 10, md: 16 },
        background: `linear-gradient(160deg, ${BRAND.pink} 0%, ${BRAND.pinkDark} 55%, #E03568 100%)`,
      }}
    >
      {/* decorative background */}
      <Blob color={alpha('#fff', 0.35)} sx={{ width: 340, height: 340, top: -120, left: -80 }} />
      <Blob color={alpha(BRAND.amber, 0.6)} sx={{ width: 260, height: 260, bottom: -100, right: -60 }} />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.4,
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.7) 1.5px, transparent 1.5px)',
          backgroundSize: '34px 34px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      <Container sx={{ position: 'relative' }}>
        <Grid container spacing={{ xs: 6, md: 4 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Reveal stagger={0.15}>
              <RevealItem>
                <Box
                  sx={{
                    display: 'inline-flex',
                    px: 1.8,
                    py: 0.7,
                    mb: 2.5,
                    borderRadius: 999,
                    bgcolor: alpha('#fff', 0.18),
                    backdropFilter: 'blur(6px)',
                    fontWeight: 800,
                    fontSize: 14,
                  }}
                >
                  {c.badge}
                </Box>
              </RevealItem>

              <RevealItem>
                <Typography variant="h1" sx={{ fontSize: { xs: 40, sm: 52, md: 64 }, mb: 2 }}>
                  {c.title}{' '}
                  <Box component="span" sx={{ color: BRAND.amber }}>
                    {c.highlight}
                  </Box>
                </Typography>
              </RevealItem>

              <RevealItem>
                <Typography
                  sx={{ fontSize: { xs: 16, md: 18 }, opacity: 0.95, maxWidth: 520, mb: 4, fontWeight: 500 }}
                >
                  {c.subtitle}
                </Typography>
              </RevealItem>

              <RevealItem>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button
                    href="#pricing"
                    size="large"
                    sx={{
                      bgcolor: '#fff',
                      color: BRAND.pink,
                      '&:hover': { bgcolor: '#fff', transform: 'translateY(-2px)' },
                    }}
                  >
                    {c.ctaPrimary}
                  </Button>
                  <Button
                    href="#pricing"
                    size="large"
                    variant="outlined"
                    sx={{
                      color: '#fff',
                      borderColor: alpha('#fff', 0.6),
                      '&:hover': { borderColor: '#fff', bgcolor: alpha('#fff', 0.1) },
                    }}
                  >
                    {c.ctaSecondary}
                  </Button>
                </Stack>
              </RevealItem>
            </Reveal>
          </Grid>

          {/* device mockups — in normal flow on mobile (no overlap with the
              CTAs above); floating/overlapping layout only on desktop */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: 'relative',
                mt: { xs: 4, md: 0 },
                minHeight: { md: 540 },
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Reveal variants={fadeUp} sx={{ zIndex: 2 }}>
                <Float amplitude={16} duration={5}>
                  <PhoneMockup
                    stories={HERO_STORIES_1}
                    greeting={c.phone.greeting}
                    sub={c.phone.sub}
                    agePrefix={c.phone.agePrefix}
                    width={240}
                  />
                </Float>
              </Reveal>

              {/* secondary decorative phone — desktop only (no room on mobile) */}
              <Box
                sx={{
                  position: 'absolute',
                  right: 10,
                  top: 30,
                  display: { xs: 'none', md: 'block' },
                  transform: 'rotate(8deg)',
                  zIndex: 1,
                }}
              >
                <Float amplitude={22} duration={6} delay={0.6}>
                  <PhoneMockup
                    stories={HERO_STORIES_2}
                    greeting={c.phone.greeting}
                    sub={c.phone.sub}
                    agePrefix={c.phone.agePrefix}
                    width={200}
                    sx={{ opacity: 0.95 }}
                  />
                </Float>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* bottom wave */}
      <Box
        aria-hidden
        component="svg"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        sx={{ position: 'absolute', bottom: -1, left: 0, width: '100%', height: { xs: 40, md: 70 } }}
      >
        <path fill="#FFFFFF" d="M0,40 C360,90 1080,-10 1440,40 L1440,80 L0,80 Z" />
      </Box>
    </Box>
  );
}
