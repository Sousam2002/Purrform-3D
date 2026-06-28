import { Card, styled } from '@mui/joy';

export const UploadCard = styled(Card)(() => ({
  padding: '24px',
  borderRadius: '20px',
  backgroundColor: 'rgba(255,255,255,0.88)',
  boxShadow: 'var(--joy-shadow-md)',
}));

export const HiddenInput = styled('input')(() => ({
  display: 'none',
}));

export const UploadPreviewImage = styled('img')(() => ({
  width: '100%',
  maxHeight: '360px',
  objectFit: 'cover',
  borderRadius: '16px',
  border: '1px solid rgba(15, 23, 42, 0.08)',
}));