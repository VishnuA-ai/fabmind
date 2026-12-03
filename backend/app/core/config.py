from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "FABMIND X"
    database_url: str = "sqlite:///./fabmind.db"
    upload_dir: str = "./uploads"
    cors_origins: str = "http://localhost:3000,http://127.0.0.1:3000"
    llm_api_key: str | None = None
    llm_base_url: str | None = None
    llm_model: str = "local-fallback"
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
