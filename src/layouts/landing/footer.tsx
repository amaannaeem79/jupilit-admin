import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import XIcon from '@mui/icons-material/X';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import MusicNoteRoundedIcon from '@mui/icons-material/MusicNoteRounded';

import { RouterLink } from 'src/routes/components';

import { StoreBadges } from 'src/sections/landing/components/store-badges';
import { COMPANY, resolveLang, getLandingContent } from 'src/sections/landing/config';

// ----------------------------------------------------------------------

const SOCIALS = [FacebookIcon, InstagramIcon, YouTubeIcon, XIcon, MusicNoteRoundedIcon];

// Internal app routes use RouterLink; anchors / external use a plain anchor.
const isInternal = (href: string) => href.startsWith('/') && !href.includes('#');

export function LandingFooter() {
  const { i18n } = useTranslation();
  const lang = resolveLang(i18n.language);
  const c = getLandingContent(lang);

  return (
    <Box component="footer" sx={{ bgcolor: '#F8F9FA', borderTop: '1px solid #eee', pt: { xs: 6, md: 8 }, pb: 4 }}>
      <Container>
        <Stack direction="row" justifyContent="center" spacing={1} sx={{ mb: 4 }}>
          {SOCIALS.map((Icon, i) => (
            <IconButton key={i} sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
              <Icon sx={{ fontSize: 22 }} />
            </IconButton>
          ))}
        </Stack>

        <Typography
          align="center"
          variant="body2"
          sx={{ color: 'text.secondary', maxWidth: 620, mx: 'auto', mb: 6 }}
        >
          {c.footer.tagline}
        </Typography>

        <Grid container spacing={4} justifyContent="center" sx={{ mb: 5 }}>
          {c.footer.columns.map((col) => (
            <Grid key={col.heading} size={{ xs: 6, sm: 3 }}>
              <Typography sx={{ fontWeight: 800, mb: 1.5, fontSize: 14 }}>{col.heading}</Typography>
              <Stack spacing={1}>
                {col.links.map((item) => (
                  <Link
                    key={item.label}
                    {...(isInternal(item.href)
                      ? { component: RouterLink, href: item.href }
                      : { href: item.href })}
                    underline="none"
                    variant="body2"
                    sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                  >
                    {item.label}
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}

          {/* Contact column (official company details) */}
          <Grid size={{ xs: 12, sm: 3 }}>
            <Typography sx={{ fontWeight: 800, mb: 1.5, fontSize: 14 }}>{c.footer.contactHeading}</Typography>
            <Stack spacing={1}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 700 }}>
                {COMPANY.legalName}
              </Typography>
              <Link
                href={`mailto:${COMPANY.email}`}
                underline="none"
                variant="body2"
                sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
              >
                {COMPANY.email}
              </Link>
              <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                {COMPANY.address}
              </Typography>
            </Stack>
          </Grid>
        </Grid>

        <Stack alignItems="center" spacing={2} sx={{ mb: 4 }}>
          <Typography sx={{ fontWeight: 800, fontSize: 13, letterSpacing: 1, color: 'text.secondary' }}>
            {c.footer.download.toUpperCase()}
          </Typography>
          <StoreBadges />
        </Stack>

        <Divider sx={{ mb: 3 }} />

        <Typography align="center" variant="caption" sx={{ color: 'text.secondary' }}>
          {c.footer.rights}
        </Typography>
      </Container>
    </Box>
  );
}
