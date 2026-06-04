import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { StoreBadges } from 'src/sections/landing/components/store-badges';
import { COMPANY, resolveLang, getLandingContent } from 'src/sections/landing/config';

// ----------------------------------------------------------------------

export function LandingFooter() {
  const { i18n } = useTranslation();
  const c = getLandingContent(resolveLang(i18n.language));

  const colAlign = { xs: 'center', md: 'flex-start' } as const;
  const textAlign = { xs: 'center', md: 'left' } as const;

  return (
    <Box component="footer" sx={{ bgcolor: '#F8F9FA', borderTop: '1px solid #eee', pt: { xs: 6, md: 8 }, pb: 4 }}>
      <Container>
        <Grid
          container
          spacing={{ xs: 5, md: 6 }}
          alignItems="flex-start"
          justifyContent="center"
          sx={{ maxWidth: 820, mx: 'auto' }}
        >
          {/* Left — download */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack alignItems={colAlign} spacing={1.8}>
              <Typography sx={{ fontWeight: 800, fontSize: 13, letterSpacing: 1, color: 'text.secondary' }}>
                {c.footer.download.toUpperCase()}
              </Typography>
              <StoreBadges />
            </Stack>
          </Grid>

          {/* Right — contact */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack alignItems={colAlign} spacing={1.2}>
              <Box sx={{ textAlign }}>
                <Typography sx={{ fontWeight: 800, fontSize: 16, color: BRAND.ink }}>
                  {c.footer.contactHeading}
                </Typography>
                <Box
                  sx={{
                    width: 48,
                    height: 3,
                    borderRadius: 2,
                    bgcolor: BRAND.pink,
                    mt: 0.75,
                    mx: { xs: 'auto', md: 0 },
                  }}
                />
              </Box>

              <Link
                href={`mailto:${COMPANY.email}`}
                underline="none"
                variant="body2"
                sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
              >
                {COMPANY.email}
              </Link>

              <Typography
                variant="caption"
                sx={{ color: 'text.secondary', lineHeight: 1.6, maxWidth: 340, textAlign }}
              >
                {COMPANY.address}
              </Typography>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ mt: { xs: 5, md: 6 }, mb: 3 }} />

        {/* Legal links + copyright */}
        <Stack alignItems="center" spacing={1.2}>
          <Stack direction="row" spacing={2.5} flexWrap="wrap" justifyContent="center" sx={{ rowGap: 1 }}>
            <Link
              component={RouterLink}
              href="/terms"
              underline="none"
              variant="caption"
              sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
            >
              {c.pricing.termsLabel}
            </Link>
            <Link
              component={RouterLink}
              href="/terms#data"
              underline="none"
              variant="caption"
              sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
            >
              {c.pricing.privacyLabel}
            </Link>
          </Stack>

          <Typography align="center" variant="caption" sx={{ color: 'text.secondary' }}>
            {c.footer.rights}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
