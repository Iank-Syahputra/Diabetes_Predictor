"""
Script to create placeholder ML models for testing.
Run this to generate dummy model files if you don't have trained models yet.
"""
import joblib
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder, StandardScaler
import os

# Create models directory if it doesn't exist
os.makedirs("models", exist_ok=True)

# Sample data for creating a dummy model
# Features: gender, age, race(5), hypertension, heart_disease, smoking_history, BMI, HbA1c, blood_glucose
n_samples = 1000

# Generate synthetic training data
np.random.seed(42)

X_train = np.random.rand(n_samples, 13)
X_train[:, 0] = np.random.randint(0, 2, n_samples)  # gender
X_train[:, 1] = np.random.randint(0, 100, n_samples)  # age
X_train[:, 2:7] = np.random.randint(0, 2, (n_samples, 5))  # race (one-hot)
X_train[:, 7] = np.random.randint(0, 2, n_samples)  # hypertension
X_train[:, 8] = np.random.randint(0, 2, n_samples)  # heart_disease
X_train[:, 9] = np.random.randint(0, 4, n_samples)  # smoking_history
X_train[:, 10] = np.random.uniform(15, 45, n_samples)  # BMI
X_train[:, 11] = np.random.uniform(4, 10, n_samples)  # HbA1c
X_train[:, 12] = np.random.uniform(70, 200, n_samples)  # blood_glucose

# Generate labels (0 = no diabetes, 1 = diabetes)
y_train = np.random.randint(0, 2, n_samples)

# Create and train model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Create scaler
scaler = StandardScaler()
scaler.fit(X_train)

# Create label encoders
gender_encoder = LabelEncoder()
gender_encoder.fit(["Male", "Female"])

smoking_encoder = LabelEncoder()
smoking_encoder.fit(["never", "current", "former", "No Info"])

# Save models
joblib.dump(model, "models/diabetes_model.pkl")
joblib.dump(scaler, "models/scaler.pkl")
joblib.dump(gender_encoder, "models/gender_encoder.pkl")
joblib.dump(smoking_encoder, "models/smoking_encoder.pkl")

print("✓ Placeholder models created successfully!")
print("\nModels saved to:")
print("  - models/diabetes_model.pkl")
print("  - models/scaler.pkl")
print("  - models/gender_encoder.pkl")
print("  - models/smoking_encoder.pkl")
print("\n⚠️  Note: These are DUMMY models for testing only.")
print("   Replace with your actual trained models from the notebook.")
