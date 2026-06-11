import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import Checkbox from '@mui/material/Checkbox';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { CheckoutDialog } from './checkout-dialog';
import { Reveal, RevealItem } from './components/motion';
import { resolveLang, getLandingContent } from './config';

import type { PlanTier } from './config';

// ----------------------------------------------------------------------

function FeatureList({ features, color }: { features: string[]; color: string }) {
  return (
    <Stack spacing={1.8} sx={{ mb: 3.5, textAlign: 'left' }}>
      {features.map((f) => (
        <Stack key={f} direction="row" spacing={1.4} alignItems="flex-start">
          <Box
            sx={{
              width: 28,
              height: 28,
              mt: '1px',
              borderRadius: '50%',
              flexShrink: 0,
              display: 'grid',
              placeItems: 'center',
              bgcolor: alpha(color, 0.14),
              color,
              fontWeight: 900,
              fontSize: 16,
            }}
          >
            ✓
          </Box>
          <Typography sx={{ color: BRAND.ink, fontWeight: 600, fontSize: { xs: 16, md: 18 }, lineHeight: 1.45 }}>
            {f}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}

// ----------------------------------------------------------------------

type PricingSectionProps = {
  id?: string;
  tone?: 'light' | 'brand';
};

export function PricingSection({ id, tone = 'light' }: PricingSectionProps) {
  const { i18n } = useTranslation();
  const c = getLandingContent(resolveLang(i18n.language));
  const p = c.pricing;
  const isBrand = tone === 'brand';

  const [agreed, setAgreed] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const renderFree = (plan: PlanTier) => (
    <RevealItem
      whileHover={{ y: -6 }}
      sx={{
        height: '100%',
        borderRadius: 4,
        p: { xs: 3, md: 4 },
        bgcolor: '#fff',
        border: '2px solid #EEF0F3',
        boxShadow: '0 12px 32px -20px rgba(0,0,0,0.2)',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Typography variant="h4" sx={{ color: BRAND.blue, mb: 1, fontSize: { xs: 26, md: 32 } }}>
        {plan.name}
      </Typography>
      <Stack direction="row" alignItems="baseline" justifyContent="center">
        <Typography sx={{ fontWeight: 900, fontSize: { xs: 38, md: 48 }, color: BRAND.ink }}>
          {plan.priceLabel}
        </Typography>
      </Stack>
      <Typography sx={{ color: 'text.secondary', mb: 3, fontSize: 16, fontWeight: 600 }}>
        {plan.sub}
      </Typography>
      <FeatureList features={plan.features} color={BRAND.blue} />
      <Box sx={{ flex: 1 }} />
      <Button component={RouterLink} href="/login" fullWidth size="large" variant="outlined" color="secondary">
        {plan.cta}
      </Button>
    </RevealItem>
  );

  const renderPremium = (plan: PlanTier) => (
    <RevealItem
      whileHover={{ y: -8 }}
      sx={{
        position: 'relative',
        height: '100%',
        borderRadius: 4,
        p: { xs: 3, md: 4 },
        pt: 5,
        bgcolor: '#fff',
        border: `2px solid ${BRAND.pink}`,
        boxShadow: `0 24px 48px -20px ${alpha(BRAND.pink, 0.5)}`,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          px: 2.5,
          py: 0.7,
          borderBottomRightRadius: 14,
          bgcolor: BRAND.pink,
          color: '#fff',
          fontWeight: 800,
          fontSize: 12,
          letterSpacing: 0.5,
        }}
      >
        ⭐ {p.bestValue}
      </Box>

      <Typography variant="h4" sx={{ color: BRAND.pink, mb: 1, fontSize: { xs: 26, md: 32 } }}>
        {plan.name}
      </Typography>
      <Stack direction="row" alignItems="baseline" justifyContent="center">
        <Typography sx={{ fontWeight: 900, fontSize: { xs: 38, md: 48 }, color: BRAND.ink }}>
          {plan.priceLabel}
        </Typography>
        <Typography sx={{ fontWeight: 700, color: BRAND.muted, ml: 0.5 }}>{plan.period}</Typography>
      </Stack>
      <Typography sx={{ color: 'text.secondary', mb: 3, fontSize: 16, fontWeight: 600 }}>
        {plan.sub}
      </Typography>

      <FeatureList features={plan.features} color={BRAND.pink} />
      <Box sx={{ flex: 1 }} />

      {/* Opens the Midtrans Snap checkout, gated behind parental consent. */}
      <Button
        disabled={!agreed}
        onClick={() => setCheckoutOpen(true)}
        fullWidth
        size="large"
        variant="contained"
        color="primary"
      >
        {plan.cta}
      </Button>

      {/* Parental consent (required before purchase — per Terms & Conditions) */}
      <Stack direction="row" spacing={1} alignItems="flex-start" sx={{ mt: 2, textAlign: 'left' }}>
        <Checkbox
          size="small"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          sx={{ p: 0, mt: '2px', color: BRAND.pink, '&.Mui-checked': { color: BRAND.pink } }}
        />
        <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
          {p.consentPrefix}
          <Link component={RouterLink} href="/terms" sx={{ fontWeight: 700, color: BRAND.pink }}>
            {p.termsLabel}
          </Link>
          {p.consentMiddle}
          <Link component={RouterLink} href="/terms#data" sx={{ fontWeight: 700, color: BRAND.pink }}>
            {p.privacyLabel}
          </Link>
          {p.consentSuffix}
        </Typography>
      </Stack>
    </RevealItem>
  );

  return (
    <Box
      id={id}
      sx={{
        scrollMarginTop: 80,
        py: { xs: 8, md: 12 },
        ...(isBrand
          ? { background: `linear-gradient(135deg, ${BRAND.blue} 0%, ${BRAND.blueDark} 100%)`, color: '#fff' }
          : { bgcolor: '#FFF5F7' }),
      }}
    >
      <Container>
        <Reveal sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
          <Typography
            variant="overline"
            sx={{ color: isBrand ? alpha('#fff', 0.85) : BRAND.pink, display: 'block', mb: 1 }}
          >
            {p.eyebrow}
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: 30, md: 40 }, mb: 1.5 }}>
            {p.title}
          </Typography>
          <Typography sx={{ opacity: isBrand ? 0.9 : 0.8, maxWidth: 540, mx: 'auto' }}>
            {p.subtitle}
          </Typography>
        </Reveal>

        <Reveal stagger={0.15}>
          <Grid container spacing={3} justifyContent="center" alignItems="stretch">
            {/* Premium shown FIRST on mobile (this is primarily a payment page),
                and on the RIGHT on desktop. */}
            <Grid size={{ xs: 12, sm: 6, md: 5 }} sx={{ order: { xs: 2, md: 1 } }}>
              {renderFree(p.free)}
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 5 }} sx={{ order: { xs: 1, md: 2 } }}>
              {renderPremium(p.premium)}
            </Grid>
          </Grid>
        </Reveal>

        <Reveal sx={{ textAlign: 'center', mt: 5 }}>
          <Typography
            sx={{
              fontWeight: 700,
              maxWidth: 520,
              mx: 'auto',
              color: isBrand ? '#fff' : BRAND.ink,
              opacity: isBrand ? 0.95 : 1,
            }}
          >
            🔒 {p.note}
          </Typography>
        </Reveal>
      </Container>

      <CheckoutDialog
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        priceLabel={p.premium.priceLabel}
        period={p.premium.period}
      />
    </Box>
  );
}
