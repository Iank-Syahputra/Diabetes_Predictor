# Dokumen Spesifikasi Aplikasi: Diabetes Risk Predictor (Demographic Model)

## 1. Project Overview

**Diabetes Risk Predictor** adalah aplikasi web berbasis Artificial Intelligence yang bertujuan untuk memberikan penilaian risiko dini penyakit diabetes kepada pengguna secara mandiri. 

### Model Machine Learning

Aplikasi ini menggunakan model **Demographic Diabetes Model** yang dilatih dengan dataset demografi dan medis pasien dari berbagai lokasi di Amerika Serikat. Model ini menggunakan **13 fitur** yang mencakup:

- **Fitur Demografi**: Age, Gender, Race (5 kategori one-hot encoded)
- **Riwayat Medis**: Hypertension, Heart Disease, Smoking History  
- **Pengukuran Klinis**: BMI, HbA1c Level, Blood Glucose Level

Model ini diimplementasikan dalam notebook: `backend/ml_training/notebooks/diabetes_demografi_lifecycle.ipynb`

### Arsitektur Aplikasi

Aplikasi ini menerapkan arsitektur **Decoupled** dengan pendekatan **API-First**:

- **Frontend (Next.js)**: Fokus pada antarmuka pengguna dan manajemen database
- **Backend (FastAPI)**: REST API untuk inference model Machine Learning
- **Database (MySQL)**: Penyimpanan data prediction history dan user management

Dengan arsitektur ini, model Machine Learning dapat diakses secara independen, aman, dan skalabel, sementara Next.js fokus pada penyajian data dan manajemen basis data relasional.

Aplikasi dirancang dengan pendekatan **user-centric**, memberikan antarmuka yang bersih, responsif, dan hasil yang mudah diinterpretasikan oleh orang awam, namun tetap memiliki landasan teknis yang kuat untuk kebutuhan medis awal.

---

## 2. Tech Stack (Spesifikasi Teknologi)

### A. Frontend (The Interface)

| Komponen | Teknologi | Deskripsi |
|----------|-----------|-----------|
| **Framework** | Next.js 14+ (App Router) | React framework dengan server-side rendering |
| **Language** | TypeScript | Type-safety untuk input medis yang ketat |
| **Styling** | Tailwind CSS | Utility-first CSS untuk desain responsif |
| **UI Components** | Shadcn/UI | Form, Card, Button, Progress, Toast, Dialog |
| **Form Management** | React Hook Form + Zod | Validasi input numerik yang ketat |
| **Data Visualization** | Shadcn/UI Charts (Recharts) | Visualisasi skor risiko dengan grafik |

### B. Backend (The AI Engine)

| Komponen | Teknologi | Deskripsi |
|----------|-----------|-----------|
| **Framework** | FastAPI | High-performance Python web framework |
| **AI Library** | Scikit-Learn & Joblib | ML model training dan deployment |
| **Data Handling** | Pandas & NumPy | Transformasi input JSON ke matriks prediksi |
| **Web Server** | Uvicorn | ASGI server untuk FastAPI |
| **Validation** | Pydantic | Schema validation untuk request/response |
| **Communication** | REST API (JSON) | API communication protocol |
| **API Documentation** | Swagger UI | Auto-generated interactive API docs |

### C. Database & ORM

| Komponen | Teknologi | Deskripsi |
|----------|-----------|-----------|
| **Database** | MySQL (via Laragon) | Relational database production-ready |
| **ORM** | Prisma ORM | Type-safe database ORM untuk Next.js |
| **Authentication** | NextAuth.js (opsional) | User authentication system |

**Mengapa Prisma?** 
Prisma sangat kuat dipadukan dengan Next.js dan TypeScript untuk mengelola skema MySQL tanpa harus menulis SQL manual secara intensif. Prisma menyediakan:
- Type safety end-to-end
- Auto-generated types dari schema
- Migration management
- Intuitive query builder

---

## 3. Core Features (Fitur Utama)

### 3.1 AI Risk Assessment Form

Form input dengan **13 parameter** sesuai model demografi:

**Data Demografi:**
- Age (Usia): 0-120 tahun
- Gender (Jenis Kelamin): Male/Female
- Race (Ras): African American, Asian, Caucasian, Hispanic, Other (one-hot encoded)

**Riwayat Medis:**
- Hypertension (Hipertensi): Ya/Tidak
- Heart Disease (Penyakit Jantung): Ya/Tidak
- Smoking History (Riwayat Merokok): Never/Current/Former/No Info

**Pengukuran Klinis:**
- BMI (Body Mass Index): kg/m²
- HbA1c Level: %
- Blood Glucose Level: mg/dL

**Validasi:**
- Real-time validation menggunakan Zod
- Memastikan semua nilai dalam rentang medis yang logis
- Required field validation
- Type validation (number, string, boolean)

### 3.2 Instant AI Inference

- **Low Latency**: Pemrosesan data melalui model Machine Learning dengan latensi rendah (<100ms)
- **Binary Output**: Status diabetes (Diabetes/Non-Diabetes)
- **Probability Score**: Nilai probabilitas 0% - 100%
- **Risk Categorization**: Low (<30%), Medium (30-60%), High (>60%)

### 3.3 Interactive Result Dashboard

**Visualisasi Hasil:**
- Gauge Chart atau Progress Bar untuk tingkat risiko
- Color-coded results:
  - 🟢 Low Risk (Hijau)
  - 🟡 Medium Risk (Kuning)
  - 🔴 High Risk (Merah)

**Rekomendasi Dinamis:**
- **Low Risk**: "Risiko rendah. Terus pertahankan gaya hidup sehat."
- **Medium Risk**: "Risiko sedang. Pertimbangkan konsultasi dengan dokter."
- **High Risk**: "Risiko tinggi. Segera konsultasi dengan spesialis endokrin."

### 3.4 Prediction History

**Fitur:**
- Menyimpan semua riwayat pengecekan ke database MySQL
- View trend kesehatan dari waktu ke waktu
- Filter by date range, risk level, diabetes result
- Export to CSV/Excel (opsional)

**Data yang Disimpan:**
- Semua 13 input features
- Prediction results (is_diabetes, probability, risk_level)
- Timestamp

### 3.5 Medical Disclaimer

**Peringatan Otomatis:**
- Hasil aplikasi **BUKAN** diagnosis final dokter
- Hanya untuk tujuan screening dan edukasi
- Selalu konsultasikan dengan tenaga medis profesional
- Disclaimer ditampilkan sebelum dan sesudah prediksi

---

## 4. Skema Database (MySQL)

Berikut adalah struktur tabel yang diimplementasikan menggunakan MySQL dan dikelola dengan Prisma ORM.

### 4.1 Tabel: `users`

Menyimpan informasi akun pengguna (opsional, untuk authentication).

| Column | Type | Attributes | Description |
|--------|------|------------|-------------|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | ID Unik Pengguna |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | Email (Unique) |
| `name` | VARCHAR(100) | NULL | Nama Pengguna |
| `password` | VARCHAR(255) | NOT NULL | Hash Password (bcrypt) |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu pendaftaran |

**Indexes:**
- `PRIMARY KEY (id)`
- `UNIQUE KEY (email)`

---

### 4.2 Tabel: `predictions` ⭐

Menyimpan riwayat input medis dan hasil dari model AI (**13 features**).

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| `id` | INT | NO | AUTO | ID Unik Prediksi (PRIMARY KEY) |
| `created_at` | TIMESTAMP | YES | NOW() | Waktu pengecekan |
| **Demographic Features** |
| `age` | INT | NO | - | Usia pasien (0-120) |
| `gender` | VARCHAR(10) | NO | - | Jenis kelamin (Male/Female) |
| `race_african_american` | BOOLEAN | YES | FALSE | Race: African American (0/1) |
| `race_asian` | BOOLEAN | YES | FALSE | Race: Asian (0/1) |
| `race_caucasian` | BOOLEAN | YES | FALSE | Race: Caucasian (0/1) |
| `race_hispanic` | BOOLEAN | YES | FALSE | Race: Hispanic (0/1) |
| `race_other` | BOOLEAN | YES | FALSE | Race: Other (0/1) |
| **Medical History** |
| `hypertension` | BOOLEAN | YES | FALSE | Riwayat hipertensi (0/1) |
| `heart_disease` | BOOLEAN | YES | FALSE | Riwayat penyakit jantung (0/1) |
| `smoking_history` | VARCHAR(20) | YES | NULL | Riwayat merokok |
| **Clinical Measurements** |
| `bmi` | FLOAT | NO | - | Body Mass Index (kg/m²) |
| `hbA1c_level` | FLOAT | NO | - | Kadar HbA1c (%) |
| `blood_glucose_level` | INT | NO | - | Kadar glukosa darah (mg/dL) |
| **Prediction Results** |
| `is_diabetes` | BOOLEAN | NO | - | Hasil prediksi (0=No, 1=Yes) |
| `probability` | FLOAT | NO | - | Skor probabilitas (0-1) |
| `risk_level` | VARCHAR(10) | NO | - | Kategori risiko (Low/Medium/High) |
| **Foreign Keys** |
| `user_id` | INT | YES | NULL | Relasi ke tabel users (optional) |

**Indexes:**
```sql
PRIMARY KEY (id)
INDEX idx_created_at (created_at)
INDEX idx_risk_level (risk_level)
INDEX idx_is_diabetes (is_diabetes)
INDEX idx_age (age)
INDEX idx_user_id (user_id) -- jika menggunakan authentication
```

**Foreign Key Constraints:**
```sql
ALTER TABLE predictions
ADD CONSTRAINT fk_predictions_users
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL;
```

---

### 4.3 Tabel: `prediction_stats` (Optional)

Tabel agregat untuk dashboard/analytics.

| Column | Type | Default | Description |
|--------|------|---------|-------------|
| `id` | INT | AUTO | ID Unik |
| `date` | TIMESTAMP | NOW() | Tanggal statistik |
| `total_predictions` | INT | 0 | Total prediksi |
| `diabetes_detected` | INT | 0 | Jumlah terdeteksi diabetes |
| `low_risk` | INT | 0 | Jumlah risiko rendah |
| `medium_risk` | INT | 0 | Jumlah risiko sedang |
| `high_risk` | INT | 0 | Jumlah risiko tinggi |
| `avg_probability` | FLOAT | 0 | Rata-rata probabilitas |

---

## 5. Alur Integrasi (Workflow)

Berikut adalah alur lengkap dari input user hingga penyimpanan database:

```
┌─────────────────────────────────────────────────────────────────┐
│                    1. NEXT.JS (FRONTEND)                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ User mengisi form dengan 13 parameter:                    │  │
│  │ - Age, Gender, Race (5), Hypertension, Heart Disease,     │  │
│  │   Smoking History, BMI, HbA1c, Blood Glucose              │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              ↓                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Server Action: Validasi data dengan Zod                   │  │
│  │ - Type checking (number, string, boolean)                 │  │
│  │ - Range validation (min/max values)                       │  │
│  │ - Required field validation                               │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↓ POST /api/v1/predictions/predict
┌─────────────────────────────────────────────────────────────────┐
│                    2. FASTAPI (BACKEND)                         │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ API Endpoint menerima request JSON                        │  │
│  │ - Pydantic validation                                     │  │
│  │ - Error handling                                          │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              ↓                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ ML Model Inference:                                       │  │
│  │ - Load model (diabetes_model.pkl)                         │  │
│  │ - Load label encoders (gender, smoking_history)           │  │
│  │ - Load scaler (StandardScaler)                            │  │
│  │ - Preprocessing: encoding + scaling                       │  │
│  │ - Prediction: model.predict()                             │  │
│  │ - Output: is_diabetes, probability, risk_level            │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              ↓                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Save to Database (via SQLAlchemy)                         │  │
│  │ - Insert all 13 features + results                        │  │
│  │ - Auto-generated ID and timestamp                         │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              ↓ JSON Response
┌─────────────────────────────────────────────────────────────────┐
│                    3. NEXT.JS (RESPONSE)                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Terima response dari FastAPI:                             │  │
│  │ {                                                         │  │
│  │   is_diabetes: false,                                     │  │
│  │   probability: 0.15,                                      │  │
│  │   risk_level: "Low",                                      │  │
│  │   message: "Your risk is low..."                          │  │
│  │ }                                                         │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              ↓                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Update UI:                                                │  │
│  │ - Display result dashboard                                │  │
│  │ - Show gauge chart / progress bar                         │  │
│  │ - Show personalized recommendation                        │  │
│  │ - Save to prediction history (Prisma ORM)                 │  │
│  │ - Refresh history list                                    │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### Step-by-Step Details:

**1. Next.js (Frontend):**
```typescript
// User fills form with 13 parameters
const formData = {
  age: 45,
  gender: "Male",
  race_african_american: 0,
  race_asian: 0,
  race_caucasian: 1,
  race_hispanic: 0,
  race_other: 0,
  hypertension: 0,
  heart_disease: 0,
  smoking_history: "never",
  bmi: 27.5,
  hbA1c_level: 5.8,
  blood_glucose_level: 100
};
```

**2. Server Action (Validation):**
```typescript
// Zod schema validation
const schema = z.object({
  age: z.number().min(0).max(120),
  gender: z.string(),
  race_african_american: z.number().binary(),
  // ... other fields
  bmi: z.number().min(10).max(60),
  hbA1c_level: z.number().min(3).max(15),
  blood_glucose_level: z.number().min(50).max(400)
});
```

**3. API Fetching:**
```typescript
const response = await fetch('http://localhost:8000/api/v1/predictions/predict', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
const result = await response.json();
```

**4. ML Inference (FastAPI):**
```python
# Preprocessing
input_data = {
    'gender': ['Male'],
    'age': [45],
    'race:AfricanAmerican': [0],
    # ... other features
}
# Label encoding + scaling
X_scaled = scaler.transform(df_input)
# Prediction
prediction = model.predict(X_scaled)[0]
probability = model.predict_proba(X_scaled)[0][1]
```

**5. Data Storage (Prisma ORM):**
```typescript
await db.prediction.create({
  data: {
    age: 45,
    gender: "Male",
    raceAfricanAmerican: false,
    // ... all 13 features
    isDiabetes: false,
    probability: 0.15,
    riskLevel: "Low"
  }
});
```

**6. UI Update:**
- Display result dengan color-coded badge
- Show personalized recommendation message
- Refresh prediction history list
- Update dashboard statistics

---

## 6. Setup & Deployment

### 6.1 Database Setup (MySQL via Laragon)

1. **Install Laragon** (jika belum)
2. **Start MySQL** di Laragon
3. **Create Database:**
   ```sql
   CREATE DATABASE diabetes_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
4. **Run Migration:**
   ```bash
   cd backend
   python migrations/001_init_mysql.sql
   ```
   Atau import via phpMyAdmin

### 6.2 Backend Setup

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Setup environment
copy .env.example .env

# Edit .env - Update DATABASE_URL
DATABASE_URL="mysql+pymysql://root:@localhost:3306/diabetes_db"

# Run application
uvicorn app.main:app --reload
```

### 6.3 Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Setup environment
copy .env.example .env

# Run development server
npm run dev
```

---

## 7. API Endpoints

### Base URL: `http://localhost:8000/api/v1`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check |
| `POST` | `/predictions/predict` | Create prediction |
| `GET` | `/predictions/history` | Get prediction history |
| `GET` | `/predictions/history/{id}` | Get prediction by ID |
| `GET` | `/predictions/history/stats` | Get statistics |
| `DELETE` | `/predictions/history/{id}` | Delete prediction |

---

## 8. phpMyAdmin Integration

### Akses phpMyAdmin:
```
http://localhost/phpmyadmin
```

### Database: `diabetes_db`

### Tabel yang tersedia:
1. **predictions** - Prediction history (main table)
2. **users** - User accounts (optional)
3. **prediction_stats** - Aggregated statistics (optional)

### Query Contoh:

**Lihat semua prediksi:**
```sql
SELECT * FROM predictions ORDER BY created_at DESC LIMIT 100;
```

**Statistik per risk level:**
```sql
SELECT 
    risk_level,
    COUNT(*) as count,
    ROUND(COUNT(*) / (SELECT COUNT(*) FROM predictions) * 100, 2) as percentage
FROM predictions
GROUP BY risk_level;
```

**Diabetes detection rate:**
```sql
SELECT 
    COUNT(*) as total_predictions,
    SUM(is_diabetes) as diabetes_count,
    ROUND(SUM(is_diabetes) / COUNT(*) * 100, 2) as diabetes_rate_pct
FROM predictions;
```

**Prediksi bulan ini:**
```sql
SELECT * FROM predictions
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 1 MONTH)
ORDER BY created_at DESC;
```

---

## 9. Medical Disclaimer

**PENTING:** Aplikasi ini hanya untuk tujuan **edukasi dan screening awal**. 

- ❌ **BUKAN** pengganti diagnosis medis profesional
- ❌ **TIDAK** boleh digunakan untuk self-diagnosis
- ✅ **HANYA** untuk memberikan awareness risiko diabetes
- ✅ **DISARANKAN** untuk berkonsultasi dengan dokter untuk diagnosis yang akurat

---

**Dokumentasi Versi**: 2.0  
**Last Updated**: Maret 2026  
**Berdasarkan**: diabetes_demografi_lifecycle.ipynb
