import { createTheme } from '@mui/material/styles';

// ----------------------------------------------------------------------
// Brand tokens lifted from the Jupilit mobile app (jupilitApp).
// Pink primary (#FF5680), playful Nunito body + Alfa Slab One display.
// This theme is SCOPED to the public landing layout only — the admin
// dashboard keeps its own (blue) MUI theme.
// ----------------------------------------------------------------------

export const BRAND = {
  pink: '#FF5680',
  pinkDark: '#F6416C',
  pinkLight: '#FFB6C1',
  pinkLighter: '#FFF5F7',
  blue: '#2196F3',
  blueDark: '#1976D2',
  amber: '#FF9800',
  green: '#1B5E20',
  ink: '#1A1A1A',
  body: '#4A4A4A',
  muted: '#666666',
} as const;

const display = '"Alfa Slab One", "Nunito", system-ui, sans-serif';
const body = '"Nunito", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

export const landingTheme = createTheme({
  // CSS variables enabled (so `theme.vars` resolves) with an isolated prefix
  // so the landing theme's variables never clash with the admin theme's.
  cssVariables: { cssVarPrefix: 'jlp', colorSchemeSelector: 'data-color-scheme' },
  palette: {
    mode: 'light',
    primary: {
      lighter: BRAND.pinkLighter,
      light: BRAND.pinkLight,
      main: BRAND.pink,
      dark: BRAND.pinkDark,
      contrastText: '#FFFFFF',
    },
    secondary: {
      light: '#64B5F6',
      main: BRAND.blue,
      dark: BRAND.blueDark,
      contrastText: '#FFFFFF',
    },
    warning: {
      light: '#FFD180',
      main: BRAND.amber,
      dark: '#F57C00',
      contrastText: '#1A1A1A',
    },
    success: { main: '#22C55E', contrastText: '#FFFFFF' },
    text: {
      primary: BRAND.ink,
      secondary: BRAND.muted,
    },
    background: {
      default: '#FFFFFF',
      paper: '#FFFFFF',
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: body,
    h1: { fontFamily: display, fontWeight: 400, lineHeight: 1.08, letterSpacing: '-0.5px' },
    h2: { fontFamily: display, fontWeight: 400, lineHeight: 1.12, letterSpacing: '-0.25px' },
    h3: { fontFamily: body, fontWeight: 900, lineHeight: 1.2 },
    h4: { fontFamily: body, fontWeight: 800, lineHeight: 1.25 },
    h5: { fontFamily: body, fontWeight: 800 },
    h6: { fontFamily: body, fontWeight: 700 },
    subtitle1: { fontWeight: 700 },
    subtitle2: { fontWeight: 700 },
    body1: { fontWeight: 500, lineHeight: 1.6 },
    body2: { fontWeight: 500, lineHeight: 1.6 },
    button: { fontWeight: 800, textTransform: 'none' },
    overline: { fontWeight: 800, letterSpacing: '1.5px' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 28,
          paddingBlock: 12,
          fontSize: '1rem',
          transition: 'transform .2s ease, box-shadow .2s ease, background-color .2s ease',
        },
        containedPrimary: {
          boxShadow: '0 10px 24px -8px rgba(255, 86, 128, 0.6)',
          '&:hover': {
            boxShadow: '0 14px 30px -8px rgba(255, 86, 128, 0.7)',
            transform: 'translateY(-2px)',
          },
        },
        sizeLarge: { paddingInline: 34, paddingBlock: 15, fontSize: '1.05rem' },
      },
    },
    MuiPaper: {
      styleOverrides: { rounded: { borderRadius: 24 } },
    },
    MuiContainer: {
      defaultProps: { maxWidth: 'lg' },
    },
  },
});
