import { useEffect } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { BRAND } from 'src/layouts/landing/landing-theme';

import { TERMS } from '../terms-content';

import type { TermsBlock } from '../terms-content';

// ----------------------------------------------------------------------

function Block({ block }: { block: TermsBlock }) {
  if (block.type === 'paragraph') {
    return (
      <Typography variant="body1" sx={{ color: BRAND.body, mb: 2 }}>
        {block.text}
      </Typography>
    );
  }
  return (
    <Stack component="ul" spacing={1.4} sx={{ pl: 0, listStyle: 'none', mb: 2 }}>
      {block.items.map((item, i) => (
        <Stack key={i} component="li" direction="row" spacing={1.5} alignItems="flex-start">
          <Box
            sx={{
              width: 8,
              height: 8,
              mt: '9px',
              borderRadius: '50%',
              flexShrink: 0,
              bgcolor: BRAND.pink,
            }}
          />
          <Typography variant="body1" sx={{ color: BRAND.body }}>
            {item.label && (
              <Box component="span" sx={{ fontWeight: 800, color: BRAND.ink }}>
                {item.label}{' '}
              </Box>
            )}
            {item.text}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}

export function TermsView() {
  // Support deep-links like /terms#data (jump to the data-protection section).
  useEffect(() => {
    const { hash } = window.location;
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <Box>
      {/* header band */}
      <Box
        sx={{
          pt: { xs: 14, md: 18 },
          pb: { xs: 6, md: 8 },
          color: '#fff',
          background: `linear-gradient(160deg, ${BRAND.pink} 0%, ${BRAND.pinkDark} 100%)`,
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ fontSize: { xs: 30, md: 44 }, mb: 1.5 }}>
            {TERMS.title}
          </Typography>
          <Box
            sx={{
              display: 'inline-flex',
              px: 1.8,
              py: 0.6,
              borderRadius: 999,
              bgcolor: alpha('#fff', 0.18),
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            {TERMS.updated}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: { xs: 6, md: 8 } }}>
        {TERMS.intro.map((text, i) => (
          <Typography key={i} variant="body1" sx={{ color: BRAND.body, mb: 2 }}>
            {text}
          </Typography>
        ))}

        <Stack spacing={5} sx={{ mt: 5 }}>
          {TERMS.sections.map((section) => (
            <Box key={section.heading} id={section.id} sx={{ scrollMarginTop: 90 }}>
              <Typography variant="h4" sx={{ fontSize: { xs: 20, md: 24 }, mb: 2, color: BRAND.ink }}>
                {section.heading}
              </Typography>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
