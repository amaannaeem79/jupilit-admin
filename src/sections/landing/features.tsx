import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { Reveal, RevealItem } from './components/motion';
import { resolveLang, getLandingContent } from './config';

// ----------------------------------------------------------------------

const ACCENTS = [BRAND.pink, BRAND.blue, BRAND.amber, '#22C55E', '#8E33FF', '#00B8D9'];

export function Features() {
  const { i18n } = useTranslation();
  const c = getLandingContent(resolveLang(i18n.language)).features;

  return (
    <Box id="features" sx={{ scrollMarginTop: 80, py: { xs: 8, md: 12 }, bgcolor: '#fff' }}>
      <Container>
        <Reveal sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
          <Typography variant="overline" sx={{ color: BRAND.pink, display: 'block', mb: 1 }}>
            {c.eyebrow}
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: 30, md: 42 }, mb: 1.5 }}>
            {c.title}
          </Typography>
          <Typography sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto', fontSize: 18 }}>
            {c.subtitle}
          </Typography>
        </Reveal>

        <Reveal stagger={0.1}>
          <Grid container spacing={3}>
            {c.items.map((item, i) => (
              <Grid key={item.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <RevealItem
                  whileHover={{ y: -6 }}
                  sx={{
                    height: '100%',
                    p: 3.5,
                    borderRadius: 4,
                    bgcolor: '#fff',
                    border: '1px solid #EEF0F3',
                    boxShadow: '0 10px 30px -22px rgba(0,0,0,0.3)',
                    transition: 'box-shadow .2s ease',
                    '&:hover': { boxShadow: '0 22px 44px -24px rgba(0,0,0,0.35)' },
                  }}
                >
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 3,
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: 28,
                      mb: 2,
                      bgcolor: alpha(ACCENTS[i % ACCENTS.length], 0.14),
                    }}
                  >
                    {item.emoji}
                  </Box>
                  <Typography variant="h5" sx={{ mb: 1, fontSize: 19 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {item.desc}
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
