import { LazyMotion, domAnimation } from 'framer-motion';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

import { RouterLink } from 'src/routes/components';

import { landingTheme } from './landing-theme';

// ----------------------------------------------------------------------
// Minimal public auth shell (parent login / sign-up). Uses the landing
// (pink / Nunito) theme with just a logo top-bar — no marketing nav/footer.
// ----------------------------------------------------------------------

type PublicAuthShellProps = { children: React.ReactNode };

export function PublicAuthShell({ children }: PublicAuthShellProps) {
  return (
    <ThemeProvider theme={landingTheme}>
      <CssBaseline />
      <LazyMotion features={domAnimation} strict>
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#fff' }}>
          {/* top bar */}
          <Box
            component="header"
            sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: '#fff' }}
          >
            <Container sx={{ display: 'flex', alignItems: 'center', height: { xs: 64, md: 76 } }}>
              <Link component={RouterLink} href="/" sx={{ display: 'inline-flex', alignItems: 'center' }}>
                <Box component="img" src="/assets/logo512.png" alt="Jupilit" sx={{ height: 40 }} />
              </Link>
            </Container>
          </Box>

          {/* content */}
          <Box sx={{ flex: 1, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
            {children}
          </Box>
        </Box>
      </LazyMotion>
    </ThemeProvider>
  );
}
