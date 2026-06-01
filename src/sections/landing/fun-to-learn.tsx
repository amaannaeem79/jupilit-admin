import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { Float, Reveal } from './components/motion';
import { PhoneMockup } from './components/phone-mockup';
import { resolveLang, getLandingContent } from './config';

// ----------------------------------------------------------------------

export function FunToLearn() {
  const { i18n } = useTranslation();
  const content = getLandingContent(resolveLang(i18n.language));
  const c = content.fun;
  const phone = content.hero.phone;

  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', py: { xs: 8, md: 12 }, bgcolor: '#FFF5F7' }}>
      {/* rainbow swoosh */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.15,
          background: `conic-gradient(from 180deg at 50% 120%, ${BRAND.pink}, ${BRAND.amber}, #22C55E, ${BRAND.blue}, #8E33FF, ${BRAND.pink})`,
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />
      <Container sx={{ position: 'relative' }}>
        <Grid container spacing={{ xs: 6, md: 4 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 2, md: 1 }, display: 'flex', justifyContent: 'center' }}>
            <Reveal>
              <Float amplitude={14} duration={5}>
                <PhoneMockup greeting={phone.greeting} sub={phone.sub} agePrefix={phone.agePrefix} width={290} />
              </Float>
            </Reveal>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }} sx={{ order: { xs: 1, md: 2 } }}>
            <Reveal>
              <Typography variant="h2" sx={{ fontSize: { xs: 30, md: 42 }, mb: 2, color: BRAND.ink }}>
                {c.title}
              </Typography>
              <Typography sx={{ color: 'text.secondary', fontSize: 18, mb: 4, maxWidth: 480 }}>
                {c.subtitle}
              </Typography>
              <Stack spacing={1.5}>
                {c.bullets.map((b) => (
                  <Stack key={b} direction="row" spacing={1.5} alignItems="center">
                    <Box
                      sx={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        flexShrink: 0,
                        display: 'grid',
                        placeItems: 'center',
                        bgcolor: alpha(BRAND.pink, 0.14),
                        color: BRAND.pink,
                        fontWeight: 900,
                      }}
                    >
                      ✓
                    </Box>
                    <Typography sx={{ fontWeight: 700, color: BRAND.ink }}>{b}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Reveal>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
