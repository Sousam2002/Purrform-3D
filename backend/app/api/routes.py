from fastapi import APIRouter, File, UploadFile
from uuid import uuid4

from app.schemas.generation import GenerateModelResponse
from app.services.generation import (
    generate_model_from_processed_image,
    get_model_url,
)
from app.services.preprocess import (
    get_processed_image_url,
    preprocess_image,
    validate_image_upload,
)
from app.services.storage import build_processed_image_path, save_upload_file

router = APIRouter()


@router.get("/health")
async def health_check() -> dict[str, str]:
    return {"status": "ok"}


@router.post("/generate", response_model=GenerateModelResponse)
async def generate_model(image: UploadFile = File(...)) -> GenerateModelResponse:
    saved_file_name, _saved_path, file_bytes = await save_upload_file(image)

    validate_image_upload(file_bytes, image.content_type)

    processed_image_name, processed_image_path = build_processed_image_path(saved_file_name)
    preprocess_image(file_bytes, processed_image_path)

    model_name, _model_path = generate_model_from_processed_image(processed_image_path)

    return GenerateModelResponse(
        jobId=str(uuid4()),
        status="completed",
        message="Image uploaded, preprocessed, and passed through the 3D generation pipeline.",
        imageUrl=get_processed_image_url(processed_image_name),
        modelUrl=get_model_url(model_name),
    )