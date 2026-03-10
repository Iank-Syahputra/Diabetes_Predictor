-- MySQL Database Initialization Script
-- Diabetes Risk Predictor Database

-- Create database
CREATE DATABASE IF NOT EXISTS diabetes_db 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE diabetes_db;

-- Drop tables if they exist (for clean setup)
DROP TABLE IF EXISTS prediction_stats;
DROP TABLE IF EXISTS predictions;
DROP TABLE IF EXISTS users;

-- ============================================
-- Table: users
-- ============================================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(100) NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: predictions
-- ============================================
CREATE TABLE predictions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Demographic Features
    age INT NOT NULL,
    gender VARCHAR(10) NOT NULL,
    race_african_american BOOLEAN DEFAULT FALSE,
    race_asian BOOLEAN DEFAULT FALSE,
    race_caucasian BOOLEAN DEFAULT FALSE,
    race_hispanic BOOLEAN DEFAULT FALSE,
    race_other BOOLEAN DEFAULT FALSE,
    
    -- Medical History
    hypertension BOOLEAN DEFAULT FALSE,
    heart_disease BOOLEAN DEFAULT FALSE,
    smoking_history VARCHAR(20) NULL,
    
    -- Clinical Measurements
    bmi FLOAT NOT NULL,
    hbA1c_level FLOAT NOT NULL,
    blood_glucose_level INT NOT NULL,
    
    -- Prediction Results
    is_diabetes BOOLEAN NOT NULL,
    probability FLOAT NOT NULL,
    risk_level VARCHAR(10) NOT NULL,
    
    -- Foreign Keys
    user_id INT NULL,
    CONSTRAINT fk_predictions_users 
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    
    INDEX idx_created_at (created_at),
    INDEX idx_risk_level (risk_level),
    INDEX idx_is_diabetes (is_diabetes),
    INDEX idx_age (age),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: prediction_stats (Optional - for aggregated statistics)
-- ============================================
CREATE TABLE prediction_stats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_predictions INT DEFAULT 0,
    diabetes_detected INT DEFAULT 0,
    low_risk INT DEFAULT 0,
    medium_risk INT DEFAULT 0,
    high_risk INT DEFAULT 0,
    avg_probability FLOAT DEFAULT 0.0,
    
    INDEX idx_date (date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Insert sample data (optional - for testing)
-- ============================================
-- INSERT INTO predictions (
--     age, gender, race_african_american, race_asian, race_caucasian,
--     race_hispanic, race_other, hypertension, heart_disease,
--     smoking_history, bmi, hbA1c_level, blood_glucose_level,
--     is_diabetes, probability, risk_level
-- ) VALUES
-- (45, 'Male', 0, 0, 1, 0, 0, 0, 0, 'never', 27.5, 5.8, 100, 0, 0.15, 'Low'),
-- (62, 'Female', 1, 0, 0, 0, 0, 1, 1, 'former', 32.1, 7.2, 180, 1, 0.78, 'High'),
-- (38, 'Male', 0, 1, 0, 0, 0, 0, 0, 'never', 24.5, 5.4, 90, 0, 0.08, 'Low');

-- ============================================
-- Verification Queries
-- ============================================
-- SELECT 'Database setup complete!' as status;
-- SHOW TABLES;
-- DESCRIBE predictions;
-- DESCRIBE users;
