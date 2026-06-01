import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { StoreBadges } from 'src/sections/landing/components/store-badges';
import { COMPANY, resolveLang, getLandingContent } from 'src/sections/landing/config';

// ----------------------------------------------------------------------

export function LandingFooter() {
  const { i18n } = useTranslation();
  const c = getLandingContent(resolveLang(i18n.language));

  const legalLinkSx = {
    color: 'text.secondary',
    '&:hover': { color: 'primary.main' },
  };

  return (
    <Box component="footer" sx={{ bgcolor: '#F8F9FA', borderTop: '1px solid #eee', pt: { xs: 6, md: 8 }, pb: 4 }}>
      <Container>
        {/* Download CTA — the footer's primary content */}
        <Stack alignItems="center" spacing={2.5} sx={{ mb: { xs: 5, md: 6 } }}>
          <Box component="img" src="/assets/logo512.png" alt="Jupilit" sx={{ height: 42 }} />

          <Typography align="center" variant="body2" sx={{ color: 'text.secondary', maxWidth: 560 }}>
            {c.footer.tagline}
          </Typography>

          <Stack alignItems="center" spacing={1.5} sx={{ mt: 1 }}>
            <Typography sx={{ fontWeight: 800, fontSize: 13, letterSpacing: 1, color: 'text.secondary' }}>
              {c.footer.download.toUpperCase()}
            </Typography>
            <StoreBadges />
          </Stack>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* Legal links + contact */}
        <Stack alignItems="center" spacing={1.5}>
          <Stack
            direction="row"
            spacing={3}
            flexWrap="wrap"
            justifyContent="center"
            sx={{ rowGap: 1 }}
          >
            <Link component={RouterLink} href="/terms" underline="none" variant="body2" sx={legalLinkSx}>
              {c.pricing.termsLabel}
            </Link>
            <Link component={RouterLink} href="/terms#data" underline="none" variant="body2" sx={legalLinkSx}>
              {c.pricing.privacyLabel}
            </Link>
            <Link href={`mailto:${COMPANY.email}`} underline="none" variant="body2" sx={legalLinkSx}>
              {COMPANY.email}
            </Link>
          </Stack>

          <Typography align="center" variant="caption" sx={{ color: 'text.secondary', maxWidth: 620 }}>
            {COMPANY.address}
          </Typography>

          <Typography align="center" variant="caption" sx={{ color: 'text.secondary' }}>
            {c.footer.rights}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
