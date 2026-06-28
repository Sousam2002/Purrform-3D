import type { ApiErrorResponse, GenerateModelResponse } from '../types/api';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export async function generateModel(file: File): Promise<GenerateModelResponse> {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(`${API_BASE_URL}/api/generate`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    let errorMessage = 'Failed to generate 3D model.';

    try {
      const errorData = (await response.json()) as ApiErrorResponse;
      errorMessage = errorData.detail ?? errorData.message ?? errorMessage;
    } catch {
      // Keep default message if backend did not return JSON.
    }

    throw new Error(errorMessage);
  }

  return (await response.json()) as GenerateModelResponse;
}