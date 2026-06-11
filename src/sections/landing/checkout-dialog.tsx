import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import CircularProgress from '@mui/material/CircularProgress';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { resolveLang, getLandingContent } from './config';
import { confirmPaymentStatus, startPremiumCheckout } from './midtrans';

// ----------------------------------------------------------------------

type Stage = 'form' | 'processing' | 'success' | 'pending' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type CheckoutDialogProps = {
  open: boolean;
  onClose: () => void;
  priceLabel: string;
  period?: string;
};

export function CheckoutDialog({ open, onClose, priceLabel, period }: CheckoutDialogProps) {
  const { i18n } = useTranslation();
  const t = getLandingContent(resolveLang(i18n.language)).pricing.checkout;

  const [stage, setStage] = useState<Stage>('form');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [emailError, setEmailError] = useState('');
  const [errorBody, setErrorBody] = useState('');

  const reset = () => {
    setStage('form');
    setEmail('');
    setName('');
    setEmailError('');
    setErrorBody('');
  };

  const handleClose = () => {
    // Don't allow closing mid-payment.
    if (stage === 'processing') return;
    reset();
    onClose();
  };

  const handleSubmit = async () => {
    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setEmailError(t.invalidEmail);
      return;
    }
    setEmailError('');
    setStage('processing');

    try {
      const { orderId, outcome } = await startPremiumCheckout(trimmed, name.trim() || undefined);

      if (outcome === 'success') {
        // Confirm server-side; ignore failure here since the popup already
        // reported success and the webhook is the authoritative backstop.
        await confirmPaymentStatus(orderId).catch(() => undefined);
        setStage('success');
      } else if (outcome === 'pending') {
        setStage('pending');
      } else if (outcome === 'closed') {
        // User dismissed the Snap popup without finishing — back to the form.
        setStage('form');
      } else {
        setErrorBody(t.errorBody);
        setStage('error');
      }
    } catch (err: any) {
      setErrorBody(err?.response?.data?.message || err?.message || t.errorBody);
      setStage('error');
    }
  };

  const renderResult = (title: string, body: string, color: string) => (
    <Stack spacing={2} alignItems="center" sx={{ textAlign: 'center', py: 1 }}>
      <Typography variant="h6" sx={{ color }}>
        {title}
      </Typography>
      <Typography sx={{ color: 'text.secondary' }}>{body}</Typography>
      <Button variant="contained" color="primary" onClick={handleClose} fullWidth>
        {t.close}
      </Button>
    </Stack>
  );

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ pr: 6 }}>
        {t.title}
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
          {t.subtitle}
        </Typography>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          disabled={stage === 'processing'}
          sx={{ position: 'absolute', right: 8, top: 8, color: 'text.secondary' }}
        >
          ✕
        </IconButton>
      </DialogTitle>

      <DialogContent>
        {stage === 'form' && (
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            <Box
              sx={{
                textAlign: 'center',
                py: 1.5,
                borderRadius: 2,
                bgcolor: '#FFF5F7',
              }}
            >
              <Typography sx={{ fontWeight: 900, fontSize: 28, color: BRAND.ink }}>
                {priceLabel}
                {period && (
                  <Typography component="span" sx={{ fontWeight: 700, color: BRAND.muted, fontSize: 16 }}>
                    {' '}
                    {period}
                  </Typography>
                )}
              </Typography>
            </Box>

            <TextField
              label={t.emailLabel}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={!!emailError}
              helperText={emailError}
              fullWidth
              autoFocus
              required
            />
            <TextField
              label={t.nameLabel}
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />

            <Button variant="contained" color="primary" size="large" onClick={handleSubmit} fullWidth>
              {t.submit}
            </Button>
          </Stack>
        )}

        {stage === 'processing' && (
          <Stack spacing={2} alignItems="center" sx={{ py: 3 }}>
            <CircularProgress />
            <Typography sx={{ color: 'text.secondary' }}>{t.processing}</Typography>
          </Stack>
        )}

        {stage === 'success' && renderResult(t.successTitle, t.successBody, BRAND.blue)}
        {stage === 'pending' && renderResult(t.pendingTitle, t.pendingBody, BRAND.ink)}
        {stage === 'error' && renderResult(t.errorTitle, errorBody || t.errorBody, BRAND.pink)}
      </DialogContent>
    </Dialog>
  );
}
