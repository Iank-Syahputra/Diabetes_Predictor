/**
 * TypeScript types for Diabetes Predictor application.
 */

export interface PredictionRequest {
  age: number;
  gender: "Male" | "Female";
  race_african_american: number;
  race_asian: number;
  race_caucasian: number;
  race_hispanic: number;
  race_other: number;
  hypertension: number;
  heart_disease: number;
  smoking_history: "never" | "current" | "former" | "No Info" | null;
  bmi: number;
  hbA1c_level: number;
  blood_glucose_level: number;
  user_id?: number | null;
}

export interface PredictionResponse {
  is_diabetes: boolean;
  probability: number;
  probability_percent: number;
  risk_level: "Low" | "Medium" | "High";
  message: string;
  prediction_id?: number;
}

export interface PredictionHistoryItem {
  id: number;
  created_at: string;
  age: number;
  gender: string;
  race_african_american: boolean;
  race_asian: boolean;
  race_caucasian: boolean;
  race_hispanic: boolean;
  race_other: boolean;
  hypertension: boolean;
  heart_disease: boolean;
  smoking_history: string | null;
  bmi: number;
  hbA1c_level: number;
  blood_glucose_level: number;
  is_diabetes: boolean;
  probability: number;
  risk_level: string;
  user_id: number | null;
}

export interface PredictionHistoryResponse {
  items: PredictionHistoryItem[];
  total: number;
  page: number;
  page_size: number;
}

export interface PredictionStats {
  total_predictions: number;
  diabetes_detected: number;
  diabetes_rate: number;
  low_risk: number;
  medium_risk: number;
  high_risk: number;
  avg_probability: number;
}

export interface HealthResponse {
  status: string;
  message: string;
  timestamp: string;
}

export type RiskLevel = "Low" | "Medium" | "High";

export const RISK_COLORS = {
  Low: "text-green-600 bg-green-100 border-green-300",
  Medium: "text-yellow-600 bg-yellow-100 border-yellow-300",
  High: "text-red-600 bg-red-100 border-red-300",
} as const;

export const RISK_LABELS = {
  Low: "Risiko Rendah",
  Medium: "Risiko Sedang",
  High: "Risiko Tinggi",
} as const;
