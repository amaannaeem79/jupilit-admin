import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { APP_STORE_URL, PLAY_STORE_URL } from '../config';

// ----------------------------------------------------------------------
// App Store + Google Play download badges (CSS-built, no external images).
// ----------------------------------------------------------------------

type BadgeProps = { href: string; icon: string; top: string; bottom: string };

function Badge({ href, icon, top, bottom }: BadgeProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener"
      underline="none"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.2,
        px: 2,
        py: 1,
        borderRadius: 2,
        bgcolor: '#111',
        color: '#fff',
        transition: 'transform .2s ease, opacity .2s ease',
        '&:hover': { transform: 'translateY(-2px)', opacity: 0.92 },
      }}
    >
      <Typography component="span" sx={{ fontSize: 24, lineHeight: 1 }}>
        {icon}
      </Typography>
      <Stack sx={{ lineHeight: 1.1 }}>
        <Typography sx={{ fontSize: 10, opacity: 0.8 }}>{top}</Typography>
        <Typography sx={{ fontSize: 15, fontWeight: 800 }}>{bottom}</Typography>
      </Stack>
    </Link>
  );
}

export function StoreBadges({ sx }: { sx?: object }) {
  return (
    <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap sx={sx}>
      <Badge href={APP_STORE_URL} icon="" top="Download on the" bottom="App Store" />
      <Badge href={PLAY_STORE_URL} icon="▶" top="GET IT ON" bottom="Google Play" />
    </Stack>
  );
}
