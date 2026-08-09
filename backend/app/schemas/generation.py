from typing import Literal

from pydantic import BaseModel


GenerationStatus = Literal["pending", "processing", "completed", "failed"]


class GenerateModelResponse(BaseModel):
    jobId: str
    status: GenerationStatus
    message: str
    imageUrl: str
    modelUrl: str