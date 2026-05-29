import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { Reveal } from './components/motion';
import { resolveLang, getLandingContent } from './config';

// ----------------------------------------------------------------------

export function DidYouKnow() {
  const { i18n } = useTranslation();
  const c = getLandingContent(resolveLang(i18n.language)).didYouKnow;

  return (
    <Box sx={{ bgcolor: '#FFF5F7', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <Reveal>
          <Box
            sx={{
              position: 'relative',
              borderRadius: 5,
              p: { xs: 4, md: 6 },
              textAlign: 'center',
              background: `linear-gradient(135deg, #FFF8E1 0%, #FFFDF5 100%)`,
              border: `2px dashed ${alpha(BRAND.amber, 0.5)}`,
              boxShadow: '0 18px 40px -24px rgba(0,0,0,0.25)',
            }}
          >
            <Typography sx={{ fontSize: 44, mb: 1 }}>💡</Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: 24, md: 30 }, mb: 1.5, color: BRAND.ink }}>
              {c.title}
            </Typography>
            <Typography sx={{ color: 'text.secondary', maxWidth: 560, mx: 'auto', fontSize: 17 }}>
              {c.body}
            </Typography>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}
