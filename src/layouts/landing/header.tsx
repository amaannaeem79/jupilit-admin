import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

import { RouterLink } from 'src/routes/components';

import { resolveLang, getLandingContent } from 'src/sections/landing/config';

// ----------------------------------------------------------------------

const NAV_LINKS = [
  { key: 'features', href: '#features' },
  { key: 'pricing', href: '#pricing' },
] as const;

export function LandingHeader() {
  const theme = useTheme();
  const { i18n } = useTranslation();
  const lang = resolveLang(i18n.language);
  const c = getLandingContent(lang);

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleLang = () => i18n.changeLanguage(lang === 'id' ? 'en' : 'id');

  const logo = (
    <Link component={RouterLink} href="/" sx={{ display: 'inline-flex', alignItems: 'center' }}>
      <Box
        component="img"
        src="/assets/logo512.png"
        alt="Jupilit"
        sx={{
          height: 40,
          transition: 'filter .3s ease',
          // White logo while the header is transparent over the pink hero;
          // full-color logo once the header turns white on scroll.
          filter: scrolled ? 'none' : 'brightness(0) invert(1)',
        }}
      />
    </Link>
  );

  // Language toggle shown as a simple ID/EN pill (no translate glyph, which
  // can read as a Chinese-language icon). Displays the current language.
  const langToggle = (
    <Button
      onClick={toggleLang}
      size="small"
      variant="outlined"
      aria-label="Ganti bahasa / Change language"
      sx={{
        minWidth: 46,
        px: 1.2,
        py: 0.4,
        borderRadius: 999,
        fontWeight: 800,
        fontSize: 13,
        letterSpacing: 0.5,
        color: scrolled ? 'text.primary' : '#fff',
        borderColor: scrolled ? 'divider' : alpha('#fff', 0.55),
        '&:hover': {
          borderColor: scrolled ? 'text.primary' : '#fff',
          bgcolor: scrolled ? 'transparent' : alpha('#fff', 0.12),
        },
      }}
    >
      {lang === 'id' ? 'ID' : 'EN'}
    </Button>
  );

  return (
    <Box
      component="header"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        transition: 'all .3s ease',
        color: scrolled ? theme.palette.text.primary : '#fff',
        bgcolor: scrolled ? alpha('#fff', 0.9) : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 4px 24px -12px rgba(0,0,0,0.2)' : 'none',
      }}
    >
      <Container>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ height: { xs: 64, md: 76 } }}
        >
          {logo}

          {/* desktop nav */}
          <Stack direction="row" spacing={3} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                underline="none"
                sx={{
                  color: 'inherit',
                  fontWeight: 700,
                  fontSize: 18,
                  opacity: 0.9,
                  '&:hover': { opacity: 1 },
                }}
              >
                {c.nav[item.key]}
              </Link>
            ))}
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>{langToggle}</Box>
            <Button
              component={RouterLink}
              href="/login"
              variant="text"
              sx={{ display: { xs: 'none', sm: 'inline-flex' }, color: 'inherit', fontWeight: 700 }}
            >
              {c.nav.login}
            </Button>
            <Button
              href="#pricing"
              variant="contained"
              color="primary"
              sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
            >
              {c.ctaTryFree}
            </Button>

            {/* mobile menu button */}
            <IconButton
              onClick={() => setOpen(true)}
              sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'inherit' }}
            >
              <MenuRoundedIcon sx={{ fontSize: 28 }} />
            </IconButton>
          </Stack>
        </Stack>
      </Container>

      {/* mobile drawer */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 280, p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Box component="img" src="/assets/logo512.png" alt="Jupilit" sx={{ height: 36 }} />
            <IconButton onClick={() => setOpen(false)}>
              <CloseRoundedIcon sx={{ fontSize: 26 }} />
            </IconButton>
          </Stack>

          <Stack spacing={1.5}>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                underline="none"
                sx={{ color: 'text.primary', fontWeight: 700, fontSize: 18, py: 1 }}
              >
                {c.nav[item.key]}
              </Link>
            ))}

            <Box sx={{ pt: 1 }}>{langToggle}</Box>

            <Button
              component={RouterLink}
              href="/login"
              variant="outlined"
              color="primary"
              fullWidth
              sx={{ mt: 1 }}
            >
              {c.nav.login}
            </Button>
            <Button href="#pricing" onClick={() => setOpen(false)} variant="contained" color="primary" fullWidth>
              {c.ctaTryFree}
            </Button>
          </Stack>

          <Typography variant="caption" sx={{ display: 'block', mt: 4, color: 'text.secondary' }}>
            Jupilit — {c.footer.rights}
          </Typography>
        </Box>
      </Drawer>
    </Box>
  );
}
