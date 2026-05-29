import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { Reveal } from './components/motion';
import { resolveLang, getLandingContent } from './config';

// ----------------------------------------------------------------------

export function Classroom() {
  const { i18n } = useTranslation();
  const c = getLandingContent(resolveLang(i18n.language)).classroom;

  return (
    <Box
      id="classroom"
      sx={{
        scrollMarginTop: 80,
        py: { xs: 8, md: 12 },
        color: '#fff',
        background: `linear-gradient(135deg, ${BRAND.green} 0%, #2E7D32 100%)`,
      }}
    >
      <Container maxWidth="md">
        <Reveal sx={{ textAlign: 'center' }}>
          <Box
            sx={{
              display: 'inline-flex',
              px: 1.8,
              py: 0.6,
              mb: 2,
              borderRadius: 999,
              bgcolor: alpha('#fff', 0.18),
              fontWeight: 800,
              fontSize: 13,
            }}
          >
            🎒 {c.eyebrow}
          </Box>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, mb: 2 }}>
            {c.title}
          </Typography>
          <Typography sx={{ opacity: 0.92, maxWidth: 600, mx: 'auto', fontSize: 18, mb: 3 }}>
            {c.body}
          </Typography>
          <Link
            href="#"
            underline="always"
            sx={{ color: '#fff', fontWeight: 800, textUnderlineOffset: 4 }}
          >
            {c.cta} →
          </Link>
        </Reveal>
      </Container>
    </Box>
  );
}
