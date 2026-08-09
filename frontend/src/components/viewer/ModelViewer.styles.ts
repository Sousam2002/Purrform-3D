import { Card, styled } from '@mui/joy';

export const ViewerCard = styled(Card)(() => ({
  padding: '20px',
  borderRadius: '20px',
  backgroundColor: 'rgba(255,255,255,0.9)',
  boxShadow: 'var(--joy-shadow-md)',
}));

export const ViewerCanvasShell = styled('div')(() => ({
  width: '100%',
  height: '420px',
  borderRadius: '16px',
  overflow: 'hidden',
  background:
    'radial-gradient(circle at top, rgba(215, 240, 255, 0.95) 0%, rgba(250, 252, 255, 1) 55%, rgba(244, 248, 252, 1) 100%)',
  border: '1px solid rgba(15, 23, 42, 0.08)',
}));