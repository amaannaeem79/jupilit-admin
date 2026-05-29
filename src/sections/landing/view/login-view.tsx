import { useState } from 'react';
import { m } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

import { RouterLink } from 'src/routes/components';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { resolveLang, getLandingContent } from '../config';

// ----------------------------------------------------------------------
// Parent / member login screen — VISUAL ONLY (not wired to auth yet).
// Modeled on the ABCmouse login layout, rebranded to Jupilit.
// ----------------------------------------------------------------------

function Mascot() {
  return (
    <Box sx={{ position: 'relative', width: 120, height: 120, mb: 1 }}>
      <Box
        component={m.div}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        sx={{
          width: 120,
          height: 120,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          fontSize: 56,
          background: `linear-gradient(135deg, ${BRAND.pink} 0%, ${BRAND.pinkDark} 100%)`,
          boxShadow: `0 18px 36px -16px ${alpha(BRAND.pink, 0.7)}`,
        }}
      >
        📚
      </Box>
      <Box sx={{ position: 'absolute', top: -4, right: 6, fontSize: 22 }}>✨</Box>
      <Box sx={{ position: 'absolute', bottom: 8, left: -6, fontSize: 16 }}>💫</Box>
      <Box sx={{ position: 'absolute', top: 18, left: -2, fontSize: 14, color: BRAND.blue }}>★</Box>
    </Box>
  );
}

export function LoginView() {
  const { i18n } = useTranslation();
  const c = getLandingContent(resolveLang(i18n.language)).login;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState(false);

  const emailEmpty = touched && !email.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    // Not functional yet — auth wiring to be added later.
  };

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 5, md: 7 } }}>
      <Stack alignItems="center" spacing={1}>
        <Mascot />

        <Typography
          align="center"
          variant="h4"
          sx={{ color: BRAND.blue, fontWeight: 900, fontSize: { xs: 24, md: 30 }, mb: 3, maxWidth: 420 }}
        >
          {c.title}
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%', maxWidth: 440 }}>
          <Typography sx={{ fontWeight: 700, fontSize: 14, mb: 0.5 }}>{c.emailLabel}</Typography>
          <TextField
            fullWidth
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            error={emailEmpty}
            helperText={emailEmpty ? c.emailError : ' '}
            placeholder="nama@email.com"
            sx={{ mb: 1 }}
          />

          <Typography sx={{ fontWeight: 700, fontSize: 14, mb: 0.5 }}>{c.passwordLabel}</Typography>
          <TextField
            fullWidth
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword((v) => !v)} edge="end" size="small">
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <Link
            href="#"
            underline="always"
            sx={{ display: 'inline-block', mt: 1.5, color: 'text.secondary', fontWeight: 600, fontSize: 14 }}
          >
            {c.forgot}
          </Link>

          <Button type="submit" fullWidth size="large" variant="contained" color="primary" sx={{ mt: 4 }}>
            {c.cta}
          </Button>
        </Box>

        <Stack alignItems="center" spacing={2} sx={{ pt: 6 }}>
          <Typography sx={{ fontWeight: 800, fontSize: 20, color: BRAND.ink }}>{c.notMember}</Typography>
          <Button component={RouterLink} href="/#pricing" variant="outlined" color="secondary" size="large">
            {c.learnMore}
          </Button>
        </Stack>
      </Stack>
    </Container>
  );
}
