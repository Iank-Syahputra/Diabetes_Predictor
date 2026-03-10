# Diabetes Risk Predictor

An AI-powered web application for diabetes risk assessment using a demographic-based machine learning model.

## 🌟 Features

- **AI-Powered Risk Assessment**: Uses a trained ML model with 13 demographic and clinical features
- **Instant Results**: Low-latency prediction (<100ms) with probability scores
- **Risk Categorization**: Low, Medium, High risk levels with color-coded results
- **Prediction History**: Store and manage all your assessments
- **Interactive Dashboard**: Clean, responsive UI with visual risk indicators
- **Medical Disclaimer**: Built-in health warnings and recommendations

## 🏗️ Architecture

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│   Frontend      │         │   Backend       │         │   Database      │
│   Next.js 14    │ ──────▶ │   FastAPI       │ ──────▶ │   MySQL         │
│   TypeScript    │ ◀────── │   ML Inference  │ ◀────── │   Prisma ORM    │
│   Tailwind CSS  │         │   Scikit-Learn  │         │                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

## 📁 Project Structure

```
Diabetes_Predictor/
├── backend/                    # FastAPI Backend
│   ├── app/
│   │   ├── api/               # API routes
│   │   ├── core/              # Config, database
│   │   ├── models/            # SQLAlchemy models
│   │   ├── schemas/           # Pydantic schemas
│   │   ├── services/          # ML service
│   │   └── main.py            # FastAPI app entry
│   ├── models/                # ML model files (.pkl)
│   ├── migrations/            # SQL migration files
│   ├── requirements.txt       # Python dependencies
│   └── .env                   # Environment variables
│
├── frontend/                   # Next.js Frontend
│   ├── prisma/
│   │   └── schema.prisma      # Database schema
│   ├── src/
│   │   ├── app/               # Next.js App Router
│   │   │   ├── history/       # History page
│   │   │   ├── globals.css    # Global styles
│   │   │   ├── layout.tsx     # Root layout
│   │   │   └── page.tsx       # Main page
│   │   ├── components/ui/     # Reusable UI components
│   │   ├── lib/               # Utilities, API client, validations
│   │   └── types/             # TypeScript types
│   ├── package.json
│   └── .env                   # Environment variables
│
├── diabetes_dataset.csv       # Training dataset
└── diabetes_demografi_lifecycle.ipynb  # ML training notebook
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI-inspired components
- **Form Management**: React Hook Form + Zod
- **Database ORM**: Prisma

### Backend
- **Framework**: FastAPI
- **ML Library**: Scikit-Learn, Joblib
- **Data Handling**: Pandas, NumPy
- **Validation**: Pydantic
- **Database**: SQLAlchemy

### Database
- **Database**: MySQL (via Laragon)
- **ORM**: Prisma (Frontend), SQLAlchemy (Backend)

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.9+
- **MySQL** (via Laragon or standalone)
- **Git**

### 1. Database Setup

1. Start MySQL via Laragon
2. Create database:

```sql
CREATE DATABASE diabetes_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. Run migration:

```bash
cd backend
# Import via phpMyAdmin or run:
mysql -u root diabetes_db < migrations/001_init_mysql.sql
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
copy .env.example .env  # Windows
# cp .env.example .env  # macOS/Linux

# Edit .env and update DATABASE_URL if needed

# Run the server
uvicorn app.main:app --reload
```

Backend will run on: **http://localhost:8000**
API Docs: **http://localhost:8000/docs**

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
copy .env.example .env  # Windows
# cp .env.example .env  # macOS/Linux

# Generate Prisma client
npm run db:generate

# (Optional) Push schema to database
npm run db:push

# Run development server
npm run dev
```

Frontend will run on: **http://localhost:3000**

## 📊 ML Model Features

The model uses **13 features**:

### Demographic Features
- Age (0-120 years)
- Gender (Male/Female)
- Race (5 categories: African American, Asian, Caucasian, Hispanic, Other)

### Medical History
- Hypertension (Yes/No)
- Heart Disease (Yes/No)
- Smoking History (Never/Current/Former/No Info)

### Clinical Measurements
- BMI (kg/m²)
- HbA1c Level (%)
- Blood Glucose Level (mg/dL)

## 📡 API Endpoints

Base URL: `http://localhost:8000/api/v1`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check |
| `POST` | `/predictions/predict` | Create prediction |
| `GET` | `/predictions/history` | Get history (paginated) |
| `GET` | `/predictions/history/{id}` | Get by ID |
| `GET` | `/predictions/history/stats` | Get statistics |
| `DELETE` | `/predictions/history/{id}` | Delete prediction |

### Example Prediction Request

```bash
curl -X POST http://localhost:8000/api/v1/predictions/predict \
  -H "Content-Type: application/json" \
  -d '{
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
    "blood_glucose_level": 100
  }'
```

### Example Response

```json
{
  "is_diabetes": false,
  "probability": 0.15,
  "probability_percent": 15.0,
  "risk_level": "Low",
  "message": "Your risk is low. Continue maintaining a healthy lifestyle.",
  "prediction_id": 1
}
```

## 🎨 UI Components

The frontend includes reusable UI components:

- **Button** - Multiple variants (default, destructive, outline, etc.)
- **Card** - Container with header, content, footer
- **Input** - Form input with validation styles
- **Label** - Form label
- **Select** - Dropdown select
- **Progress** - Progress bar for risk visualization
- **Alert** - Warning, success, error messages

## ⚠️ Medical Disclaimer

**IMPORTANT**: This application is for **educational and screening purposes only**.

- ❌ NOT a substitute for professional medical diagnosis
- ❌ NOT for self-diagnosis
- ✅ For awareness and early screening only
- ✅ ALWAYS consult with healthcare professionals

## 🧪 Testing the Application

1. Open **http://localhost:3000**
2. Fill out the health assessment form with valid data
3. Click "Assess Risk"
4. View your results with risk level and recommendations
5. Navigate to "View History" to see all past predictions

## 📝 Database Schema

### predictions table

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| created_at | TIMESTAMP | Prediction timestamp |
| age | INT | Patient age |
| gender | VARCHAR | Gender |
| race_* | BOOLEAN | Race one-hot encoded |
| hypertension | BOOLEAN | Hypertension history |
| heart_disease | BOOLEAN | Heart disease history |
| smoking_history | VARCHAR | Smoking history |
| bmi | FLOAT | Body Mass Index |
| hbA1c_level | FLOAT | HbA1c percentage |
| blood_glucose_level | INT | Glucose level (mg/dL) |
| is_diabetes | BOOLEAN | Prediction result |
| probability | FLOAT | Probability score |
| risk_level | VARCHAR | Low/Medium/High |
| user_id | INT | Optional user FK |

## 🔧 Development

### Backend Development

```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Development

```bash
cd frontend
npm run dev
```

### Database Migrations

```bash
cd frontend
npm run db:migrate
```

## 📄 License

This project is for educational purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Version**: 2.0  
**Last Updated**: March 2026  
**Based on**: diabetes_demografi_lifecycle.ipynb
