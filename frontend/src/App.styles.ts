import { Box, Card, Typography } from '@mui/joy';
import { styled } from '@mui/joy/styles';

export const PageShell = styled(Box)(() => ({
  minHeight: '100vh',
  background:
    'radial-gradient(circle at top, #d7f0ff 0%, #f7fbff 45%, #fffaf3 100%)',
  paddingTop: '48px',
  paddingBottom: '48px',
}));

export const HeroCard = styled(Card)(() => ({
  padding: '32px',
  borderRadius: '24px',
  boxShadow: 'var(--joy-shadow-lg)',
  backdropFilter: 'blur(12px)',
}));

export const HeroTitle = styled(Typography)(() => ({
  fontSize: 'clamp(2rem, 5vw, 3rem)',
}));