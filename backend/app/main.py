"""
Main FastAPI application entry point.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.predictions import router as predictions_router

# Create FastAPI application
app = FastAPI(
    title="Diabetes Risk Predictor API",
    description="""
## Diabetes Risk Predictor API (Demographic Model)

This API provides AI-powered diabetes risk assessment using a demographic-based machine learning model.

### Features:
* **13 Feature Analysis**: Age, Gender, Race, Medical History, and Clinical Measurements
* **Instant Prediction**: Low-latency ML inference (<100ms)
* **Risk Categorization**: Low, Medium, High risk levels
* **History Tracking**: Store and retrieve prediction history
* **Statistics**: Aggregated insights from all predictions

### Model Information:
The model is trained on demographic and medical data from patients across the United States.
It uses 13 features including demographic information, medical history, and clinical measurements.

### ⚠️ Medical Disclaimer:
This API is for **educational and screening purposes only**. 
Results should NOT be used for self-diagnosis. Always consult with healthcare professionals.
    """,
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include routers
app.include_router(predictions_router, prefix="/api/v1")


@app.get("/")
async def root():
    """Root endpoint with API information."""
    return {
        "name": "Diabetes Risk Predictor API",
        "version": "2.0.0",
        "description": "AI-powered diabetes risk assessment using demographic model",
        "docs": "/docs",
        "health": "/api/v1/health"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=settings.host,
        port=settings.port,
        reload=settings.debug
    )
