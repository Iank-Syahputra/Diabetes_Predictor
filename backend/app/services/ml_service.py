"""
ML Model service for diabetes prediction inference.
Handles model loading, preprocessing, and prediction.
"""
import joblib
import pandas as pd
import numpy as np
from typing import Dict, Any, Tuple
from app.core.config import settings
from app.schemas.prediction import PredictionRequest


class MLModelService:
    """Service for ML model inference."""
    
    def __init__(self):
        self.model = None
        self.scaler = None
        self.gender_encoder = None
        self.smoking_encoder = None
        self._load_models()

    def _load_models(self):
        """Load all ML models and encoders from disk."""
        try:
            self.model = joblib.load(settings.model_path)
            self.scaler = joblib.load(settings.scaler_path)
            # Load label_encoders dictionary (contains 'gender' and 'smoking_history' encoders)
            label_encoders = joblib.load(settings.gender_encoder_path)
            self.gender_encoder = label_encoders['gender']
            self.smoking_encoder = label_encoders['smoking_history']
        except FileNotFoundError as e:
            print(f"Warning: Model file not found: {e}")
            print("Models will be loaded when available.")
        except Exception as e:
            print(f"Error loading models: {e}")
            raise
    
    def _prepare_input_data(self, request: PredictionRequest) -> pd.DataFrame:
        """
        Prepare input data for model prediction.
        Converts request data into DataFrame with proper feature columns.
        """
        # Create DataFrame with demographic features
        data = {
            'gender': [request.gender],
            'age': [request.age],
            'race:AfricanAmerican': [request.race_african_american],
            'race:Asian': [request.race_asian],
            'race:Caucasian': [request.race_caucasian],
            'race:Hispanic': [request.race_hispanic],
            'race:Other': [request.race_other],
            'hypertension': [request.hypertension],
            'heart_disease': [request.heart_disease],
            'smoking_history': [request.smoking_history if request.smoking_history else 'No Info'],
            'bmi': [request.bmi],
            'hbA1c_level': [request.hbA1c_level],
            'blood_glucose_level': [request.blood_glucose_level]
        }
        
        df = pd.DataFrame(data)
        return df
    
    def _preprocess(self, df: pd.DataFrame) -> np.ndarray:
        """
        Preprocess input data for model prediction.
        Applies label encoding and feature scaling.
        """
        # Encode gender
        if self.gender_encoder:
            df['gender'] = self.gender_encoder.transform(df['gender'])
        
        # Encode smoking history
        if self.smoking_encoder:
            df['smoking_history'] = self.smoking_encoder.transform(df['smoking_history'])
        
        # Scale features
        if self.scaler:
            X_scaled = self.scaler.transform(df)
        else:
            X_scaled = df.values
        
        return X_scaled
    
    def _calculate_risk_level(self, probability: float) -> str:
        """Calculate risk level based on probability."""
        if probability < 0.30:
            return "Low"
        elif probability <= 0.60:
            return "Medium"
        else:
            return "High"
    
    def _generate_message(self, risk_level: str, is_diabetes: bool) -> str:
        """Generate personalized recommendation message."""
        messages = {
            ("Low", False): "Your risk is low. Continue maintaining a healthy lifestyle with regular exercise and balanced nutrition.",
            ("Low", True): "While the model indicates diabetes, your probability is relatively low. Consult a doctor for confirmation.",
            ("Medium", False): "Your risk is moderate. Consider scheduling a check-up with your healthcare provider.",
            ("Medium", True): "Your risk is moderate to high. It's recommended to consult with a doctor for further evaluation.",
            ("High", False): "Your risk level is elevated. Please consult with a healthcare professional soon.",
            ("High", True): "Your risk is high. We strongly recommend consulting with an endocrinology specialist immediately."
        }
        return messages.get((risk_level, is_diabetes), "Please consult with a healthcare professional for proper evaluation.")
    
    def predict(self, request: PredictionRequest) -> Dict[str, Any]:
        """
        Perform diabetes prediction.
        
        Args:
            request: PredictionRequest with 13 demographic features
            
        Returns:
            Dictionary containing prediction results
        """
        if self.model is None:
            raise RuntimeError("ML model not loaded. Please ensure model files exist.")
        
        # Prepare input data
        df_input = self._prepare_input_data(request)
        
        # Preprocess
        X_processed = self._preprocess(df_input)
        
        # Predict
        prediction = self.model.predict(X_processed)[0]
        probabilities = self.model.predict_proba(X_processed)[0]
        
        # Extract results
        is_diabetes = bool(prediction == 1)
        probability = float(probabilities[1])  # Probability of diabetes (class 1)
        probability_percent = round(probability * 100, 2)
        risk_level = self._calculate_risk_level(probability)
        message = self._generate_message(risk_level, is_diabetes)
        
        return {
            "is_diabetes": is_diabetes,
            "probability": round(probability, 4),
            "probability_percent": probability_percent,
            "risk_level": risk_level,
            "message": message
        }


# Singleton instance
ml_service = MLModelService()
