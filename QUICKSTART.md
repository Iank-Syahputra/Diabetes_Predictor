# Quick Start Guide - Diabetes Risk Predictor

This guide will help you get the application running in under 10 minutes.

## Prerequisites Checklist

- [ ] Python 3.9+ installed
- [ ] Node.js 18+ installed
- [ ] MySQL running (via Laragon or standalone)
- [ ] Git installed

## Step-by-Step Setup

### Step 1: Database Setup (2 minutes)

1. Start MySQL via Laragon
2. Open phpMyAdmin (http://localhost/phpmyadmin)
3. Click "SQL" tab and run:

```sql
CREATE DATABASE diabetes_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

4. Select `diabetes_db` database
5. Import the migration file:
   - Click "Import" tab
   - Choose file: `backend/migrations/001_init_mysql.sql`
   - Click "Go"

### Step 2: Backend Setup (3 minutes)

Open terminal in the `backend` folder:

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create dummy ML models (for testing)
python create_dummy_models.py

# Start server
uvicorn app.main:app --reload
```

✅ Backend running on: http://localhost:8000
✅ API Docs: http://localhost:8000/docs

### Step 3: Frontend Setup (3 minutes)

Open a **new terminal** in the `frontend` folder:

```bash
cd frontend

# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Start development server
npm run dev
```

✅ Frontend running on: http://localhost:3000

### Step 4: Test the Application (1 minute)

1. Open browser: http://localhost:3000
2. Fill out the health assessment form
3. Click "Assess Risk"
4. View your results!

## Troubleshooting

### Backend won't start

**Error: Module not found**
```bash
pip install -r requirements.txt
```

**Error: Database connection failed**
- Check MySQL is running
- Verify database `diabetes_db` exists
- Check `.env` file has correct `DATABASE_URL`

**Error: Model file not found**
```bash
python create_dummy_models.py
```

### Frontend won't start

**Error: Module not found**
```bash
npm install
```

**Error: Prisma client not generated**
```bash
npm run db:generate
```

**Error: Port 3000 already in use**
```bash
# Use different port
npm run dev -- -p 3001
```

### Database Issues

**Can't connect to MySQL**
- Ensure Laragon is running
- Check MySQL port (default: 3306)
- Verify credentials in `.env` files

**Table doesn't exist**
- Re-run the migration SQL file
- Or run: `npm run db:push` (from frontend folder)

## Project Structure Overview

```
Diabetes_Predictor/
├── backend/              # FastAPI ML API
│   ├── app/
│   │   └── main.py      # Entry point
│   ├── models/          # ML model files
│   └── .env             # Backend config
│
├── frontend/            # Next.js UI
│   ├── src/app/         # Pages
│   └── .env             # Frontend config
│
└── README.md            # Full documentation
```

## Next Steps

1. **Explore API Docs**: Visit http://localhost:8000/docs
2. **View History**: Click "View History" on the app
3. **Check Database**: Open phpMyAdmin to see stored predictions
4. **Customize**: Modify styles, add features, improve ML model

## Development Commands

### Backend
```bash
# Run server
uvicorn app.main:app --reload

# Run tests (if available)
pytest

# Deactivate virtualenv
deactivate
```

### Frontend
```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Generate Prisma types
npm run db:generate

# Push schema to database
npm run db:push
```

## Getting Help

- Check the main [README.md](README.md) for detailed docs
- Review API documentation at http://localhost:8000/docs
- Check database in phpMyAdmin: http://localhost/phpmyadmin

---

**Happy Coding! 🚀**
