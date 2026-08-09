import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, Html, OrbitControls, useGLTF } from '@react-three/drei';
import { Stack, Typography } from '@mui/joy';
import { ViewerCanvasShell, ViewerCard } from './ModelViewer.styles';

type ModelViewerProps = {
  modelUrl: string | null;
};

type GLTFModelProps = {
  modelUrl: string;
};

function LoadingFallback() {
  return (
    <Html center>
      <Typography level="body-sm">Loading 3D model...</Typography>
    </Html>
  );
}

function EmptyState() {
  return (
    <ViewerCard variant="outlined">
      <Stack spacing={1}>
        <Typography level="title-md">3D Preview</Typography>
        <Typography level="body-sm">
          Generate a model to preview it here.
        </Typography>
      </Stack>
    </ViewerCard>
  );
}

function GLTFModel({ modelUrl }: GLTFModelProps) {
  const { scene } = useGLTF(modelUrl);

  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}

function ModelViewer({ modelUrl }: ModelViewerProps) {
  if (!modelUrl) {
    return <EmptyState />;
  }

  return (
    <ViewerCard variant="outlined">
      <Stack spacing={1.5}>
        <Typography level="title-md">3D Preview</Typography>

        <ViewerCanvasShell>
          <Canvas camera={{ position: [0, 1.5, 4], fov: 50 }}>
            <ambientLight intensity={1.1} />
            <directionalLight position={[3, 4, 5]} intensity={1.4} />
            <directionalLight position={[-2, 2, -3]} intensity={0.8} />

            <Suspense fallback={<LoadingFallback />}>
              <GLTFModel modelUrl={modelUrl} />
            </Suspense>

            <OrbitControls enablePan enableZoom enableRotate />
          </Canvas>
        </ViewerCanvasShell>
      </Stack>
    </ViewerCard>
  );
}

export default ModelViewer;