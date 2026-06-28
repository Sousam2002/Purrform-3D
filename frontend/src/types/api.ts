export type GenerationStatus = 'pending' | 'processing' | 'completed' | 'failed';

export type GenerateModelResponse = {
  jobId: string;
  status: GenerationStatus;
  message: string;
  imageUrl: string;
  modelUrl: string;
};

export type ApiErrorResponse = {
  detail?: string;
  message?: string;
};