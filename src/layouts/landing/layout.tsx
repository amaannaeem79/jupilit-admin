import { LazyMotion, domAnimation } from 'framer-motion';

import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

import { LandingHeader } from './header';
import { LandingFooter } from './footer';
import { landingTheme } from './landing-theme';

// ----------------------------------------------------------------------
// Public landing layout. Wraps content in its OWN (pink, Nunito) theme so
// the admin dashboard's blue theme is never affected. Header + Footer are
// rendered around the page content.
// ----------------------------------------------------------------------

type LandingLayoutProps = { children: React.ReactNode };

export function LandingLayout({ children }: LandingLayoutProps) {
  return (
    <ThemeProvider theme={landingTheme}>
      <CssBaseline />
      <LazyMotion features={domAnimation} strict>
        <Box sx={{ overflowX: 'hidden', bgcolor: 'background.default' }}>
          <LandingHeader />
          <Box component="main">{children}</Box>
          <LandingFooter />
        </Box>
      </LazyMotion>
    </ThemeProvider>
  );
}
