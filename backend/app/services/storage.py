from pathlib import Path
from uuid import uuid4

from fastapi import UploadFile

from app.core.config import get_storage_root, settings


def ensure_storage_directories() -> None:
    storage_root = get_storage_root()
    (storage_root / settings.uploads_dir_name).mkdir(parents=True, exist_ok=True)
    (storage_root / settings.processed_dir_name).mkdir(parents=True, exist_ok=True)
    (storage_root / settings.models_dir_name).mkdir(parents=True, exist_ok=True)


async def save_upload_file(upload_file: UploadFile) -> tuple[str, Path, bytes]:
    file_extension = Path(upload_file.filename or "").suffix.lower() or ".png"
    file_name = f"{uuid4()}{file_extension}"

    upload_dir = get_storage_root() / settings.uploads_dir_name
    upload_path = upload_dir / file_name

    file_bytes = await upload_file.read()
    upload_path.write_bytes(file_bytes)

    return file_name, upload_path, file_bytes


def build_processed_image_path(source_file_name: str) -> tuple[str, Path]:
    processed_name = f"{Path(source_file_name).stem}.png"
    processed_dir = get_storage_root() / settings.processed_dir_name
    processed_path = processed_dir / processed_name
    return processed_name, processed_path


def build_model_path() -> tuple[str, Path]:
    model_name = f"{uuid4()}.glb"
    model_dir = get_storage_root() / settings.models_dir_name
    model_path = model_dir / model_name
    return model_name, model_path