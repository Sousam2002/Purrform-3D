from io import BytesIO
from pathlib import Path

from fastapi import HTTPException
from PIL import Image, UnidentifiedImageError
from rembg import remove

from app.core.config import settings


ALLOWED_IMAGE_TYPES = {
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
}


def validate_image_upload(file_bytes: bytes, content_type: str | None) -> None:
    if not content_type or content_type.lower() not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported image type. Please upload JPG, PNG, or WEBP.",
        )

    if not file_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    if len(file_bytes) > settings.max_upload_size_bytes:
        raise HTTPException(
            status_code=400,
            detail=f"Image is too large. Max size is {settings.max_upload_size_bytes // (1024 * 1024)}MB.",
        )

def preprocess_image(file_bytes: bytes, output_path: Path) -> None:
    try:
        original_image = Image.open(BytesIO(file_bytes)).convert("RGBA")
    except UnidentifiedImageError as error:
        raise HTTPException(status_code=400, detail="Could not read the uploaded image.") from error

    background_removed_bytes = remove(file_bytes)

    try:
        processed_image = Image.open(BytesIO(background_removed_bytes)).convert("RGBA")
    except UnidentifiedImageError as error:
        raise HTTPException(
            status_code=500,
            detail="Background removal succeeded but the processed image could not be opened.",
        ) from error

    processed_image.thumbnail(
        (settings.max_image_width, settings.max_image_height),
        Image.Resampling.LANCZOS,
    )

    output_path.parent.mkdir(parents=True, exist_ok=True)
    processed_image.save(output_path, format=settings.processed_image_format)


def get_processed_image_url(file_name: str) -> str:
    return f"/storage/{settings.processed_dir_name}/{file_name}"