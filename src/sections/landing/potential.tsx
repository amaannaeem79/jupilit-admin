import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { resolveLang, getLandingContent } from './config';
import { Reveal, scaleIn, RevealItem } from './components/motion';

// ----------------------------------------------------------------------

export function Potential() {
  const { i18n } = useTranslation();
  const c = getLandingContent(resolveLang(i18n.language)).potential;

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        color: '#fff',
        textAlign: 'center',
        background: `linear-gradient(135deg, ${BRAND.blue} 0%, ${BRAND.blueDark} 100%)`,
      }}
    >
      <Container>
        <Reveal sx={{ mb: { xs: 5, md: 7 } }}>
          <Typography variant="h2" sx={{ fontSize: { xs: 30, md: 42 }, mb: 2 }}>
            {c.title}
          </Typography>
          <Typography sx={{ opacity: 0.92, maxWidth: 620, mx: 'auto', fontSize: 18 }}>
            {c.subtitle}
          </Typography>
        </Reveal>

        <Reveal stagger={0.1}>
          <Grid container spacing={3} justifyContent="center">
            {c.stats.map((s) => (
              <Grid key={s.label} size={{ xs: 6, md: 3 }}>
                <RevealItem
                  variants={scaleIn}
                  sx={{
                    borderRadius: 4,
                    py: { xs: 3, md: 4 },
                    px: 2,
                    height: '100%',
                    bgcolor: alpha('#fff', 0.12),
                    backdropFilter: 'blur(6px)',
                    border: `1px solid ${alpha('#fff', 0.2)}`,
                  }}
                >
                  <Typography sx={{ fontWeight: 900, fontSize: { xs: 30, md: 40 }, lineHeight: 1 }}>
                    {s.value}
                  </Typography>
                  <Typography sx={{ mt: 1, opacity: 0.9, fontWeight: 700, fontSize: 14 }}>
                    {s.label}
                  </Typography>
                </RevealItem>
              </Grid>
            ))}
          </Grid>
        </Reveal>
      </Container>
    </Box>
  );
}
