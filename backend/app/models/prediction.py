"""
SQLAlchemy models for database tables.
"""
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Index
from sqlalchemy.sql import func
from app.core.database import Base


class Prediction(Base):
    """Prediction history model (13 features)."""
    
    __tablename__ = "predictions"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), index=True)
    
    # Demographic Features
    age = Column(Integer, nullable=False, index=True)
    gender = Column(String(10), nullable=False)
    race_african_american = Column(Boolean, default=False)
    race_asian = Column(Boolean, default=False)
    race_caucasian = Column(Boolean, default=False)
    race_hispanic = Column(Boolean, default=False)
    race_other = Column(Boolean, default=False)
    
    # Medical History
    hypertension = Column(Boolean, default=False)
    heart_disease = Column(Boolean, default=False)
    smoking_history = Column(String(20), nullable=True)
    
    # Clinical Measurements
    bmi = Column(Float, nullable=False)
    hbA1c_level = Column(Float, nullable=False)
    blood_glucose_level = Column(Integer, nullable=False)
    
    # Prediction Results
    is_diabetes = Column(Boolean, nullable=False, index=True)
    probability = Column(Float, nullable=False)
    risk_level = Column(String(10), nullable=False, index=True)
    
    # Foreign Keys
    user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    
    # Relationships
    # user = relationship("User", back_populates="predictions")
    
    def __repr__(self):
        return f"<Prediction(id={self.id}, is_diabetes={self.is_diabetes}, risk_level={self.risk_level})>"


class User(Base):
    """User model for authentication (optional)."""
    
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    name = Column(String(100), nullable=True)
    password = Column(String(255), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    # predictions = relationship("Prediction", back_populates="user")
    
    def __repr__(self):
        return f"<User(id={self.id}, email={self.email})>"


class PredictionStat(Base):
    """Aggregated statistics model (optional)."""
    
    __tablename__ = "prediction_stats"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    date = Column(DateTime(timezone=True), server_default=func.now(), index=True)
    total_predictions = Column(Integer, default=0)
    diabetes_detected = Column(Integer, default=0)
    low_risk = Column(Integer, default=0)
    medium_risk = Column(Integer, default=0)
    high_risk = Column(Integer, default=0)
    avg_probability = Column(Float, default=0.0)
    
    def __repr__(self):
        return f"<PredictionStat(id={self.id}, date={self.date})>"
