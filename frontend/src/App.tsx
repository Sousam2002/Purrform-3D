import { Button, Container, Stack, Typography } from '@mui/joy';
import { useEffect, useState } from 'react';
import { HeroCard, HeroTitle, PageShell } from './App.styles';
import ImageUpload from './components/upload/ImageUpload';
import { generateModel } from './services/modelService';
import type { GenerateModelResponse } from './types/api';

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GenerateModelResponse | null>(null);

  useEffect(() => {
    if (!selectedFile) {
      setSelectedImageUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setSelectedImageUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedFile]);

  const handleFileSelect = (file: File | null) => {
    setResult(null);

    if (!file) {
      setSelectedFile(null);
      setErrorMessage('');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setSelectedFile(null);
      setErrorMessage('Please choose a valid image file.');
      return;
    }

    setSelectedFile(file);
    setErrorMessage('');
  };

  const handleGenerateClick = async () => {
    if (!selectedFile) {
      setErrorMessage('Please select an image before generating.');
      return;
    }

    try {
      setIsGenerating(true);
      setErrorMessage('');

      const response = await generateModel(selectedFile);
      setResult(response);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Something went wrong while generating the model.';
      setErrorMessage(message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <PageShell>
      <Container maxWidth="md">
        <HeroCard variant="outlined">
          <Stack spacing={3}>
            <HeroTitle level="h1">PurrForm 3D</HeroTitle>

            <Typography level="title-lg">
              AI Cat Image to 3D Model Generator
            </Typography>

            <Typography level="body-md">
              Upload a cat image, let the backend preprocess it and generate a 3D
              model, then preview the result directly in your browser.
            </Typography>

            <ImageUpload
              selectedImageUrl={selectedImageUrl}
              selectedFileName={selectedFile?.name ?? null}
              errorMessage={errorMessage}
              onFileSelect={handleFileSelect}
            />

            <Button
              size="lg"
              sx={{ alignSelf: 'flex-start' }}
              disabled={!selectedFile || isGenerating}
              loading={isGenerating}
              onClick={handleGenerateClick}
            >
              Generate 3D Model
            </Button>

            {result ? (
              <Stack spacing={1}>
                <Typography level="title-md">Generation result</Typography>
                <Typography level="body-sm">Status: {result.status}</Typography>
                <Typography level="body-sm">Message: {result.message}</Typography>
                <Typography level="body-sm">Model URL: {result.modelUrl}</Typography>
              </Stack>
            ) : null}
          </Stack>
        </HeroCard>
      </Container>
    </PageShell>
  );
}

export default App;