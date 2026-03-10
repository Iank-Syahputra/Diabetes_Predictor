"""
Pydantic schemas for request/response validation.
"""
from pydantic import BaseModel, Field
from typing import Optional, Literal
from datetime import datetime


class PredictionRequest(BaseModel):
    """Schema for prediction request with 13 demographic features."""
    
    # Demographic Features
    age: int = Field(..., ge=0, le=120, description="Patient age (0-120)")
    gender: Literal["Male", "Female"] = Field(..., description="Patient gender")
    race_african_american: int = Field(0, ge=0, le=1, description="Race: African American (0/1)")
    race_asian: int = Field(0, ge=0, le=1, description="Race: Asian (0/1)")
    race_caucasian: int = Field(0, ge=0, le=1, description="Race: Caucasian (0/1)")
    race_hispanic: int = Field(0, ge=0, le=1, description="Race: Hispanic (0/1)")
    race_other: int = Field(0, ge=0, le=1, description="Race: Other (0/1)")
    
    # Medical History
    hypertension: int = Field(0, ge=0, le=1, description="Hypertension history (0/1)")
    heart_disease: int = Field(0, ge=0, le=1, description="Heart disease history (0/1)")
    smoking_history: Optional[Literal["never", "current", "former", "No Info"]] = Field(
        None, description="Smoking history"
    )
    
    # Clinical Measurements
    bmi: float = Field(..., ge=10, le=60, description="Body Mass Index (kg/m²)")
    hbA1c_level: float = Field(..., ge=3, le=15, description="HbA1c level (%)")
    blood_glucose_level: int = Field(..., ge=50, le=400, description="Blood glucose level (mg/dL)")
    
    # Optional user ID for authentication
    user_id: Optional[int] = Field(None, description="User ID (optional)")
    
    class Config:
        json_schema_extra = {
            "example": {
                "age": 45,
                "gender": "Male",
                "race_african_american": 0,
                "race_asian": 0,
                "race_caucasian": 1,
                "race_hispanic": 0,
                "race_other": 0,
                "hypertension": 0,
                "heart_disease": 0,
                "smoking_history": "never",
                "bmi": 27.5,
                "hbA1c_level": 5.8,
                "blood_glucose_level": 100,
                "user_id": None
            }
        }


class PredictionResponse(BaseModel):
    """Schema for prediction response."""
    
    is_diabetes: bool = Field(..., description="Diabetes prediction (True/False)")
    probability: float = Field(..., ge=0, le=1, description="Probability score (0-1)")
    probability_percent: float = Field(..., description="Probability as percentage (0-100)")
    risk_level: Literal["Low", "Medium", "High"] = Field(..., description="Risk category")
    message: str = Field(..., description="Personalized recommendation message")
    prediction_id: Optional[int] = Field(None, description="Database prediction ID")
    
    class Config:
        json_schema_extra = {
            "example": {
                "is_diabetes": False,
                "probability": 0.15,
                "probability_percent": 15.0,
                "risk_level": "Low",
                "message": "Your risk is low. Continue maintaining a healthy lifestyle.",
                "prediction_id": 1
            }
        }


class PredictionHistoryItem(BaseModel):
    """Schema for a single prediction history item."""
    
    id: int
    created_at: datetime
    age: int
    gender: str
    race_african_american: bool
    race_asian: bool
    race_caucasian: bool
    race_hispanic: bool
    race_other: bool
    hypertension: bool
    heart_disease: bool
    smoking_history: Optional[str]
    bmi: float
    hbA1c_level: float
    blood_glucose_level: int
    is_diabetes: bool
    probability: float
    risk_level: str
    user_id: Optional[int]
    
    class Config:
        from_attributes = True


class PredictionHistoryResponse(BaseModel):
    """Schema for prediction history list response."""
    
    items: list[PredictionHistoryItem]
    total: int
    page: int
    page_size: int
    
    class Config:
        from_attributes = True


class PredictionStats(BaseModel):
    """Schema for prediction statistics."""
    
    total_predictions: int
    diabetes_detected: int
    diabetes_rate: float
    low_risk: int
    medium_risk: int
    high_risk: int
    avg_probability: float


class HealthResponse(BaseModel):
    """Schema for health check response."""
    
    status: str
    message: str
    timestamp: datetime
