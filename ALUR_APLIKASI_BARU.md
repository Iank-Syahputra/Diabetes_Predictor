# 📋 Dokumentasi Alur Aplikasi Baru - Diabetes Risk Predictor

## 🎯 Ringkasan Perubahan

Aplikasi telah diubah dari satu halaman menjadi aplikasi web medis profesional dengan **7 halaman terpisah** yang memiliki alur jelas dan terstruktur.

---

## 🗺️ Struktur Halaman Baru

### 1. **Halaman Beranda (`/`)** 
**File:** `frontend/src/app/page.tsx`

**Fungsi:** Landing page dengan informasi aplikasi

**Komponen:**
- `HeroSection` - Banner utama dengan CTA
- `FeaturesSection` - 6 kartu fitur unggulan
- `InfoSection` - Cara kerja aplikasi (3 langkah)
- `CTASection` - Ajakan untuk mulai assessment

**Navigasi ke:**
- `/assessment` - Tombol "Mulai Assessment"
- `/history` - Tombol "Lihat Riwayat"

---

### 2. **Halaman Assessment (`/assessment`)**
**File:** `frontend/src/app/assessment/page.tsx`

**Fungsi:** Form input 13 parameter kesehatan

**Sections:**
1. **Data Demografi** - Usia, Jenis Kelamin, Ras (5 pilihan)
2. **Riwayat Medis** - Hipertensi, Penyakit Jantung, Riwayat Merokok
3. **Pengukuran Klinis** - BMI, HbA1c, Glukosa Darah

**Validasi:**
- Real-time dengan Zod
- Required fields
- Range validation (min/max)

**Aksi:**
- Submit → Redirect ke `/processing?id={prediction_id}`
- Reset → Clear form
- Back → Kembali ke beranda

---

### 3. **Halaman Processing (`/processing`)**
**File:** `frontend/src/app/processing/page.tsx`

**Fungsi:** Loading page dengan progress animation

**Fitur:**
- Progress bar animasi (0-100%)
- Status text yang berubah per stage
- 5 stage animasi (masing-masing ~400ms)
- Auto-redirect ke `/results/[id]` setelah selesai

**Stages:**
1. 20% - "Mengvalidasi data..."
2. 40% - "Menganalisis parameter demografi..."
3. 60% - "Memproses riwayat medis..."
4. 80% - "Menghitung risiko diabetes..."
5. 100% - "Menyiapkan hasil..."

---

### 4. **Halaman Hasil (`/results/[id]`)**
**File:** `frontend/src/app/results/[id]/page.tsx`

**Fungsi:** Menampilkan hasil assessment

**Komponen:**
- `ResultCard` - Status diabetes, risk level, probability
- `Recommendation` - Rekomendasi berdasarkan risiko
- `InputSummary` - Ringkasan data yang diinput

**Informasi yang Ditampilkan:**
- Status: Diabetes Terdeteksi / Tidak Terdeteksi
- Risk Level: 🟢 Rendah / 🟡 Sedang / 🔴 Tinggi
- Probability: 0-100%
- Rekomendasi personal
- Detail 13 input parameters

**Navigasi:**
- `/history` - Lihat riwayat
- `/assessment` - Assessment baru
- `/` - Kembali ke beranda

---

### 5. **Halaman Riwayat (`/history`)**
**File:** `frontend/src/app/history/page.tsx`

**Fungsi:** Tabel riwayat semua assessment

**Komponen:**
- `StatisticsCard` - Statistik ringkas (6 metrics)
- `HistoryFilters` - Filter by risk level & result
- `HistoryTable` - Tabel riwayat dengan pagination

**Statistik yang Ditampilkan:**
- Total Assessment
- Diabetes Terdeteksi (% rate)
- Risiko Rendah
- Risiko Sedang
- Risiko Tinggi
- Rata-rata Probabilitas

**Filter:**
- Risk Level: Semua / Rendah / Sedang / Tinggi
- Result: Semua / Diabetes / Normal

**Aksi per Row:**
- 👁️ Detail → `/history/[id]`
- 🗑️ Hapus → Delete dengan konfirmasi

**Pagination:**
- 10 items per halaman
- Previous / Next buttons

---

### 6. **Halaman Detail Riwayat (`/history/[id]`)**
**File:** `frontend/src/app/history/[id]/page.tsx`

**Fungsi:** Detail lengkap assessment per ID

**Komponen:**
- `ResultCard` - Hasil assessment
- `Recommendation` - Rekomendasi
- `InputSummary` - Detail input

**Informasi Tambahan:**
- ID Prediksi
- Tanggal & Waktu Assessment
- Semua 13 parameter input
- Hasil dan probabilitas

**Aksi:**
- 🗑️ Hapus → Delete dan redirect ke `/history`
- 🔄 Assessment Baru → `/assessment`
- 📋 Kembali ke Riwayat → `/history`
- 🏠 Kembali ke Beranda → `/`

---

## 🔄 Alur Pengguna (User Flow)

### Alur Utama (Primary Flow)

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   LANDING   │────▶│ ASSESSMENT  │────▶│ PROCESSING  │
│   PAGE (/)  │     │  (/assessment)│   │ (/processing)│
└─────────────┘     └─────────────┘     └─────────────┘
                                               │
                                               ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   HISTORY   │◀────│   RESULTS   │◀────│   RESULTS   │
│  (/history) │     │(/results/[id])│   │(/results/[id])│
└─────────────┘     └─────────────┘     └─────────────┘
       │
       ▼
┌─────────────┐
│   DETAIL    │
│(/history/[id])│
└─────────────┘
```

### Alur Lengkap (Detailed Flow)

```
┌──────────────────────────────────────────────────────────────────┐
│                         START                                    │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│                    LANDING PAGE (/)                              │
│  • Hero Section dengan CTA                                       │
│  • Features (6 cards)                                            │
│  • How it Works (3 steps)                                        │
│  • CTA Section                                                   │
└──────────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              │                               │
              ▼                               ▼
┌─────────────────────────┐     ┌─────────────────────────┐
│   ASSESSMENT PAGE       │     │    HISTORY PAGE         │
│   (/assessment)         │     │   (/history)            │
│   • Form 13 parameter   │     │   • Statistics          │
│   • Validasi real-time  │     │   • Filters             │
│   • Submit → Processing │     │   • Table riwayat       │
└─────────────────────────┘     │   • Detail per ID       │
              │                 └─────────────────────────┘
              ▼                               │
┌─────────────────────────┐                   │
│   PROCESSING PAGE       │                   │
│   (/processing)         │                   │
│   • Loading animation   │                   │
│   • Progress bar        │                   │
│   • Auto-redirect       │                   │
└─────────────────────────┘                   │
              │                               │
              ▼                               ▼
┌─────────────────────────┐     ┌─────────────────────────┐
│   RESULTS PAGE          │     │   DETAIL HISTORY PAGE   │
│   (/results/[id])       │     │   (/history/[id])       │
│   • Result Card         │     │   • Same as Results     │
│   • Recommendation      │     │   • Delete action       │
│   • Input Summary       │     │   • Back to History     │
│   • Navigate to History │     │                         │
└─────────────────────────┘     └─────────────────────────┘
              │                               │
              └───────────────┬───────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│                    BACK TO ANY PAGE                              │
│  • Beranda (/)                                                   │
│  • Assessment (/assessment)                                      │
│  • History (/history)                                            │
└──────────────────────────────────────────────────────────────────┘
```

---

## 📁 Struktur File Baru

```
frontend/src/
├── app/
│   ├── page.tsx                      # Landing Page
│   ├── layout.tsx                    # Root Layout (Header + Footer)
│   ├── assessment/
│   │   └── page.tsx                  # Assessment Form Page
│   ├── processing/
│   │   └── page.tsx                  # Loading/Processing Page
│   ├── results/
│   │   └── [id]/
│   │       └── page.tsx              # Results Detail Page
│   └── history/
│       ├── page.tsx                  # History List Page
│       └── [id]/
│           └── page.tsx              # History Item Detail Page
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx                # Navigation Header
│   │   └── Footer.tsx                # Footer dengan Disclaimer
│   ├── landing/
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── InfoSection.tsx
│   │   └── CTASection.tsx
│   ├── results/
│   │   ├── ResultCard.tsx
│   │   ├── Recommendation.tsx
│   │   └── InputSummary.tsx
│   └── history/
│       ├── StatisticsCard.tsx
│       ├── HistoryFilters.tsx
│       └── HistoryTable.tsx
│
└── lib/
    ├── api.ts                        # API client
    ├── validations.ts                # Zod schemas
    └── utils.ts                      # Utility functions
```

---

## 🎨 Komponen UI yang Dibuat

### Layout Components
| Komponen | File | Deskripsi |
|----------|------|-----------|
| `Header` | `components/layout/Header.tsx` | Navigation bar dengan logo dan menu |
| `Footer` | `components/layout/Footer.tsx` | Footer dengan disclaimer medis |

### Landing Components
| Komponen | File | Deskripsi |
|----------|------|-----------|
| `HeroSection` | `components/landing/HeroSection.tsx` | Hero banner dengan CTA |
| `FeaturesSection` | `components/landing/FeaturesSection.tsx` | 6 kartu fitur unggulan |
| `InfoSection` | `components/landing/InfoSection.tsx` | Cara kerja (3 langkah) |
| `CTASection` | `components/landing/CTASection.tsx` | Call-to-action section |

### Results Components
| Komponen | File | Deskripsi |
|----------|------|-----------|
| `ResultCard` | `components/results/ResultCard.tsx` | Card hasil assessment |
| `Recommendation` | `components/results/Recommendation.tsx` | Rekomendasi dinamis |
| `InputSummary` | `components/results/InputSummary.tsx` | Ringkasan input |

### History Components
| Komponen | File | Deskripsi |
|----------|------|-----------|
| `StatisticsCard` | `components/history/StatisticsCard.tsx` | Statistik ringkas |
| `HistoryFilters` | `components/history/HistoryFilters.tsx` | Filter riwayat |
| `HistoryTable` | `components/history/HistoryTable.tsx` | Tabel riwayat |

### UI Components (Baru)
| Komponen | File | Deskripsi |
|----------|------|-----------|
| `Table` | `components/ui/table.tsx` | Table component system |

---

## 🔧 Perubahan pada File Existing

### `frontend/src/app/layout.tsx`
- ✅ Tambah import `Header` dan `Footer`
- ✅ Ubah struktur jadi flex column
- ✅ Tambah `lang="id"` pada HTML tag
- ✅ Update metadata description ke Bahasa Indonesia

### `frontend/src/app/history/page.tsx`
- ✅ Refactor total dengan komponen terpisah
- ✅ Tambah `StatisticsCard`
- ✅ Tambah `HistoryFilters`
- ✅ Tambah `HistoryTable`
- ✅ Tambah pagination

### `frontend/src/app/page.tsx`
- ✅ Replace dengan Landing Page
- ✅ Import semua landing section components

---

## 🚀 Cara Menjalankan Aplikasi

### 1. Start Backend
```bash
cd backend
venv\Scripts\activate  # Windows
uvicorn app.main:app --reload
```

Backend runs on: **http://localhost:8000**

### 2. Start Frontend
```bash
cd frontend
npm run dev
```

Frontend runs on: **http://localhost:3000**

---

## 📊 Perbandingan Sebelum vs Sesudah

| Aspek | Sebelum | Sesudah |
|-------|---------|---------|
| **Jumlah Halaman** | 2 (Home + History) | 6 (Landing + Assessment + Processing + Results + History + Detail) |
| **Alur** | Langsung hasil di halaman yang sama | Terpisah dengan loading page |
| **Navigasi** | Minimal | Lengkap dengan header & footer |
| **User Experience** | Functional | Professional medical app flow |
| **Loading State** | Inline spinner | Dedicated processing page |
| **Result View** | Side panel | Full page dengan detail |
| **History** | Basic table | Table + Filters + Statistics |

---

## ✅ Checklist Fitur

### Landing Page
- [x] Hero section dengan CTA
- [x] Features showcase (6 cards)
- [x] How it works (3 steps)
- [x] CTA section
- [x] Stats showcase

### Assessment
- [x] Form 13 parameter
- [x] Validasi real-time
- [x] Error handling
- [x] Reset functionality
- [x] Back navigation

### Processing
- [x] Loading animation
- [x] Progress bar
- [x] Stage indicators
- [x] Auto-redirect

### Results
- [x] Result card
- [x] Risk level badge
- [x] Probability progress
- [x] Recommendation
- [x] Input summary
- [x] Navigation buttons

### History
- [x] Statistics card
- [x] Filters (risk, result)
- [x] Data table
- [x] Pagination
- [x] Delete action
- [x] Detail link

### Detail History
- [x] Full result view
- [x] Delete action
- [x] Back navigation
- [x] Timestamp display

---

## 🎯 Kesimpulan

Aplikasi sekarang memiliki **alur yang jelas dan terstruktur** seperti aplikasi medis profesional:

1. **User-friendly** - Navigasi intuitif dengan header & footer
2. **Professional flow** - Separate pages untuk setiap fungsi
3. **Better UX** - Loading state yang informatif
4. **Comprehensive** - Statistics & filters untuk history
5. **Scalable** - Struktur modular mudah dikembangkan

---

**Versi:** 3.0
**Terakhir Diupdate:** Maret 2026
**Status:** ✅ Complete
