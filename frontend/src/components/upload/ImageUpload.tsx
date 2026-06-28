import { Button, FormHelperText, Stack, Typography } from '@mui/joy';
import type { ChangeEvent } from 'react';
import {
  HiddenInput,
  UploadCard,
  UploadPreviewImage,
} from './ImageUpload.styles';

type ImageUploadProps = {
  selectedImageUrl: string | null;
  selectedFileName: string | null;
  errorMessage?: string;
  onFileSelect: (file: File | null) => void;
};

function ImageUpload({
  selectedImageUrl,
  selectedFileName,
  errorMessage,
  onFileSelect,
}: ImageUploadProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    onFileSelect(file);
  };

  return (
    <UploadCard variant="outlined">
      <Stack spacing={2}>
        <Typography level="title-lg">Upload a cat image</Typography>

        <Typography level="body-sm">
          Choose a clear image of a cat. Later, this will be sent to the backend
          for preprocessing and 3D generation.
        </Typography>

        <label>
          <HiddenInput type="file" accept="image/*" onChange={handleChange} />
          <Button component="span" size="lg">
            Choose Image
          </Button>
        </label>

        {selectedFileName ? (
          <Typography level="body-sm">Selected file: {selectedFileName}</Typography>
        ) : (
          <Typography level="body-sm">No file selected yet.</Typography>
        )}

        {selectedImageUrl ? (
          <UploadPreviewImage src={selectedImageUrl} alt="Selected cat preview" />
        ) : null}

        {errorMessage ? <FormHelperText>{errorMessage}</FormHelperText> : null}
      </Stack>
    </UploadCard>
  );
}

export default ImageUpload;