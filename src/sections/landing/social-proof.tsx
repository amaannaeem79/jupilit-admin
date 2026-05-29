import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { Reveal, RevealItem } from './components/motion';
import { resolveLang, getLandingContent } from './config';

// ----------------------------------------------------------------------

export function SocialProof() {
  const { i18n } = useTranslation();
  const c = getLandingContent(resolveLang(i18n.language)).social;

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#fff' }}>
      <Container>
        <Reveal sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 38 }, mb: 1.5 }}>
            {c.headline}
          </Typography>
          <Stack direction="row" spacing={1} justifyContent="center" alignItems="center">
            <Typography sx={{ color: BRAND.amber, fontWeight: 900, fontSize: 24 }}>{c.rating}</Typography>
            <Typography sx={{ color: 'text.secondary', fontWeight: 700 }}>· {c.reviews}</Typography>
          </Stack>
        </Reveal>

        <Reveal stagger={0.12}>
          <Grid container spacing={3}>
            {c.testimonials.map((t) => (
              <Grid key={t.name} size={{ xs: 12, md: 4 }}>
                <RevealItem
                  sx={{
                    height: '100%',
                    p: 3.5,
                    borderRadius: 4,
                    bgcolor: '#FFF5F7',
                    border: '1px solid #FFE0E8',
                  }}
                >
                  <Typography sx={{ color: BRAND.amber, fontSize: 18, mb: 1 }}>★★★★★</Typography>
                  <Typography sx={{ fontWeight: 600, color: BRAND.ink, mb: 2, fontStyle: 'italic' }}>
                    “{t.quote}”
                  </Typography>
                  <Typography sx={{ fontWeight: 800, color: BRAND.pink, fontSize: 14 }}>— {t.name}</Typography>
                </RevealItem>
              </Grid>
            ))}
          </Grid>
        </Reveal>
      </Container>
    </Box>
  );
}
