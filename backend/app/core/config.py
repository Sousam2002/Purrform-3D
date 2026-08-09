from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "PurrForm 3D API"
    app_version: str = "0.1.0"
    debug: bool = True

    api_prefix: str = "/api"
    cors_origins: list[str] = ["http://localhost:5173"]

    max_upload_size_bytes: int = 10 * 1024 * 1024
    max_image_width: int = 1024
    max_image_height: int = 1024
    processed_image_format: str = "PNG"

    uploads_dir_name: str = "uploads"
    processed_dir_name: str = "processed"
    models_dir_name: str = "models"

    generation_provider: str = "mock"
    generation_timeout_seconds: int = 120
    output_model_format: str = "glb"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()


def get_project_root() -> Path:
    return Path(__file__).resolve().parents[3]


def get_storage_root() -> Path:
    return (get_project_root() / "storage").resolve()