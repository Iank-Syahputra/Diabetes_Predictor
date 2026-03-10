"""
Configuration settings for the FastAPI application.
"""
from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""
    
    # Database
    database_url: str = "mysql+pymysql://root:@localhost:3306/diabetes_db"
    
    # ML Model Paths
    model_path: str = "models/diabetes_model.pkl"
    scaler_path: str = "models/scaler.pkl"
    gender_encoder_path: str = "models/gender_encoder.pkl"
    smoking_encoder_path: str = "models/smoking_encoder.pkl"
    
    # Server
    host: str = "0.0.0.0"
    port: int = 8000
    debug: bool = True
    
    # CORS
    allowed_origins: List[str] = ["http://localhost:3000", "http://localhost:3001"]
    
    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
