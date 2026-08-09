import { Button, Container, Link, Stack, Typography } from '@mui/joy';
import { useEffect, useState } from 'react';
import { HeroCard, HeroTitle, PageShell } from './App.styles';
import ImageUpload from './components/upload/ImageUpload';
import ModelViewer from './components/viewer/ModelViewer';
import { generateModel } from './services/modelService';
import type { GenerateModelResponse } from './types/api';

const SAMPLE_MODEL_URL = '/models/sample-cat.glb';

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

  const previewModelUrl = result ? SAMPLE_MODEL_URL : null;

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
              <Stack spacing={1.5}>
                <Typography level="title-md">Generation result</Typography>
                <Typography level="body-sm">Status: {result.status}</Typography>
                <Typography level="body-sm">Message: {result.message}</Typography>
                <Typography level="body-sm">Model URL: {result.modelUrl}</Typography>
                <Typography level="body-xs">
                  Viewer is currently using a local sample GLB until backend model
                  generation produces a real renderable file.
                </Typography>

                <Link
                  href={`http://localhost:8000${result.modelUrl}`}
                  download
                  underline="none"
                  sx={{ alignSelf: 'flex-start' }}
                >
                  <Button size="sm" variant="soft">
                    Download Generated Model
                  </Button>
                </Link>
              </Stack>
            ) : null}

            <ModelViewer modelUrl={previewModelUrl} />
          </Stack>
        </HeroCard>
      </Container>
    </PageShell>
  );
}

export default App;