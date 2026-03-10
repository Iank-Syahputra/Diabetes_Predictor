"""
FastAPI router for prediction endpoints.
"""
from fastapi import APIRouter, HTTPException, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
from datetime import datetime

from app.schemas.prediction import (
    PredictionRequest,
    PredictionResponse,
    PredictionHistoryResponse,
    PredictionHistoryItem,
    PredictionStats,
    HealthResponse
)
from app.services.ml_service import ml_service
from app.core.database import get_db
from app.models.prediction import Prediction

router = APIRouter()


@router.get("/health", response_model=HealthResponse, tags=["Health"])
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "message": "Diabetes Predictor API is running",
        "timestamp": datetime.now()
    }


@router.post("/predictions/predict", response_model=PredictionResponse, tags=["Predictions"])
async def create_prediction(
    request: PredictionRequest,
    db: Session = Depends(get_db)
):
    """
    Create a new diabetes prediction.
    
    This endpoint:
    1. Validates input data (13 demographic features)
    2. Runs ML model inference
    3. Saves prediction to database
    4. Returns prediction results with risk assessment
    """
    try:
        # Perform ML inference
        result = ml_service.predict(request)
        
        # Save to database
        db_prediction = Prediction(
            age=request.age,
            gender=request.gender,
            race_african_american=bool(request.race_african_american),
            race_asian=bool(request.race_asian),
            race_caucasian=bool(request.race_caucasian),
            race_hispanic=bool(request.race_hispanic),
            race_other=bool(request.race_other),
            hypertension=bool(request.hypertension),
            heart_disease=bool(request.heart_disease),
            smoking_history=request.smoking_history,
            bmi=request.bmi,
            hbA1c_level=request.hbA1c_level,
            blood_glucose_level=request.blood_glucose_level,
            is_diabetes=result["is_diabetes"],
            probability=result["probability"],
            risk_level=result["risk_level"],
            user_id=request.user_id
        )
        
        db.add(db_prediction)
        db.commit()
        db.refresh(db_prediction)
        
        # Add prediction ID to response
        result["prediction_id"] = db_prediction.id
        
        return result
        
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")


@router.get("/predictions/history", response_model=PredictionHistoryResponse, tags=["Predictions"])
async def get_prediction_history(
    page: int = Query(1, ge=1, description="Page number"),
    page_size: int = Query(10, ge=1, le=100, description="Items per page"),
    risk_level: Optional[str] = Query(None, description="Filter by risk level"),
    is_diabetes: Optional[bool] = Query(None, description="Filter by diabetes result"),
    db: Session = Depends(get_db)
):
    """
    Get prediction history with pagination and filters.
    """
    try:
        # Build query
        query = db.query(Prediction).order_by(Prediction.created_at.desc())
        
        # Apply filters
        if risk_level:
            query = query.filter(Prediction.risk_level == risk_level)
        if is_diabetes is not None:
            query = query.filter(Prediction.is_diabetes == is_diabetes)
        
        # Get total count
        total = query.count()
        
        # Apply pagination
        offset = (page - 1) * page_size
        items = query.offset(offset).limit(page_size).all()
        
        return {
            "items": items,
            "total": total,
            "page": page,
            "page_size": page_size
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch history: {str(e)}")


@router.get("/predictions/history/{prediction_id}", response_model=PredictionHistoryItem, tags=["Predictions"])
async def get_prediction_by_id(
    prediction_id: int,
    db: Session = Depends(get_db)
):
    """
    Get a specific prediction by ID.
    """
    prediction = db.query(Prediction).filter(Prediction.id == prediction_id).first()
    
    if not prediction:
        raise HTTPException(status_code=404, detail="Prediction not found")
    
    return prediction


@router.get("/predictions/history/stats", response_model=PredictionStats, tags=["Predictions"])
async def get_prediction_stats(
    db: Session = Depends(get_db)
):
    """
    Get aggregated statistics for all predictions.
    """
    try:
        # Get total predictions
        total = db.query(Prediction).count()
        
        if total == 0:
            return {
                "total_predictions": 0,
                "diabetes_detected": 0,
                "diabetes_rate": 0.0,
                "low_risk": 0,
                "medium_risk": 0,
                "high_risk": 0,
                "avg_probability": 0.0
            }
        
        # Get diabetes count
        diabetes_count = db.query(Prediction).filter(Prediction.is_diabetes == True).count()
        
        # Get risk level counts
        low_risk = db.query(Prediction).filter(Prediction.risk_level == "Low").count()
        medium_risk = db.query(Prediction).filter(Prediction.risk_level == "Medium").count()
        high_risk = db.query(Prediction).filter(Prediction.risk_level == "High").count()
        
        # Get average probability
        from sqlalchemy import func
        avg_prob = db.query(func.avg(Prediction.probability)).scalar() or 0.0
        
        return {
            "total_predictions": total,
            "diabetes_detected": diabetes_count,
            "diabetes_rate": round((diabetes_count / total) * 100, 2),
            "low_risk": low_risk,
            "medium_risk": medium_risk,
            "high_risk": high_risk,
            "avg_probability": round(avg_prob * 100, 2)
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch stats: {str(e)}")


@router.delete("/predictions/history/{prediction_id}", tags=["Predictions"])
async def delete_prediction(
    prediction_id: int,
    db: Session = Depends(get_db)
):
    """
    Delete a specific prediction by ID.
    """
    prediction = db.query(Prediction).filter(Prediction.id == prediction_id).first()
    
    if not prediction:
        raise HTTPException(status_code=404, detail="Prediction not found")
    
    db.delete(prediction)
    db.commit()
    
    return {"message": "Prediction deleted successfully", "id": prediction_id}
