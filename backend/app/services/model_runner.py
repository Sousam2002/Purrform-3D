from pathlib import Path

from fastapi import HTTPException

from app.core.config import settings


def _write_mock_glb(output_model_path: Path, processed_image_path: Path) -> None:
    """
    MVP placeholder writer.

    This creates a fake .glb file so the backend pipeline and storage flow can be
    exercised before a real 3D generation backend is integrated.
    """
    placeholder_bytes = (
        b"glTF-placeholder-generated-from:"
        + processed_image_path.name.encode("utf-8")
    )
    output_model_path.write_bytes(placeholder_bytes)


def _run_triposr_placeholder(processed_image_path: Path, output_model_path: Path) -> None:
    """
    Reserved integration point for a future TripoSR backend.
    """
    raise HTTPException(
        status_code=501,
        detail=(
            "TripoSR generation is not integrated yet. "
            "Set GENERATION_PROVIDER=mock for the current MVP pipeline."
        ),
    )


def run_model_pipeline(processed_image_path: Path, output_model_path: Path) -> None:
    provider = settings.generation_provider.lower().strip()

    if provider == "mock":
        _write_mock_glb(output_model_path, processed_image_path)
        return

    if provider == "triposr":
        _run_triposr_placeholder(processed_image_path, output_model_path)
        return

    raise HTTPException(
        status_code=500,
        detail=(
            f"Unsupported generation provider '{settings.generation_provider}'. "
            "Supported providers right now: mock, triposr."
        ),
    )