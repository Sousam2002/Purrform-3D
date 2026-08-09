from pathlib import Path

from fastapi import HTTPException

from app.services.model_runner import run_model_pipeline
from app.services.storage import build_model_path


def generate_model_from_processed_image(processed_image_path: Path) -> tuple[str, Path]:
    model_name, model_path = build_model_path()

    try:
        run_model_pipeline(processed_image_path, model_path)
    except HTTPException:
        raise
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail="The 3D model generation pipeline failed unexpectedly.",
        ) from error

    if not model_path.exists():
        raise HTTPException(
            status_code=500,
            detail="Model generation finished without producing an output file.",
        )

    if model_path.stat().st_size == 0:
        raise HTTPException(
            status_code=500,
            detail="Model generation produced an empty output file.",
        )

    return model_name, model_path


def get_model_url(file_name: str) -> str:
    return f"/storage/models/{file_name}"