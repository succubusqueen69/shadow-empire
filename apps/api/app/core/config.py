from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Shadow Empire API"
    app_env: str = "development"
    cors_origins: str = "http://localhost:3000,http://localhost:3001"
    supabase_url: str
    supabase_service_role_key: str

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()