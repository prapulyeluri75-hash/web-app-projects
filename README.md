# Web Applications — Complete Build

Two full MERN-stack web applications built from the [Web Development Project Guide](./Web_Development_Project_Guide.md).

---

## 🚀 Projects

### 1. Job Listing Portal (`/job-portal`)
Connects job seekers with employers via role-based dashboards, advanced job search, and application tracking.

### 2. Certificate Verification System (`/cert-system`)
Admins bulk-upload internship data via Excel; students verify and download certificates by unique ID.

---

## 📋 Prerequisites

- Node.js v18+ — [nodejs.org](https://nodejs.org)
- MongoDB (local OR [MongoDB Atlas](https://mongodb.com/atlas))
- Git

---

## ⚙️ Setup & Run

### Job Listing Portal

```bash
# Backend
cd job-portal/backend
cp .env.example .env          # Edit MONGODB_URI if using Atlas
npm install
npm run dev                    # Runs on http://localhost:5000

# Frontend (new terminal)
cd job-portal/frontend
npm install
npm run dev                    # Runs on http://localhost:5173
```

### Certificate Verification System

```bash
# Backend
cd cert-system/backend
cp .env.example .env          # Edit MONGODB_URI if using Atlas
npm install
npm run dev                    # Runs on http://localhost:5001

# Create first admin account (one-time)
# POST http://localhost:5001/api/auth/create-admin
# Body: { "name": "Admin", "email": "admin@amdox.in", "password": "yourpassword" }

# Frontend (new terminal)
cd cert-system/frontend
npm install
npm run dev                    # Runs on http://localhost:5174
```

---

## 🗂️ Project Structure

```
Web app/
├── job-portal/
│   ├── backend/          → Node.js + Express API (port 5000)
│   │   ├── config/       → DB connection
│   │   ├── middleware/   → JWT auth, Multer upload
│   │   ├── models/       → User, Job, Application, Profiles
│   │   ├── routes/       → /api/auth, /api/jobs, /api/applications, /api/profile
│   │   └── server.js
│   └── frontend/         → React + Vite + Tailwind (port 5173)
│       └── src/
│           ├── context/  → AuthContext (JWT)
│           ├── components/ → Navbar, JobCard, UI
│           └── pages/    → Home, Login, Register, Jobs, JobDetail, Dashboards
└── cert-system/
    ├── backend/          → Node.js + Express API (port 5001)
    │   ├── models/       → Admin, Certificate, DownloadLog
    │   ├── routes/       → /api/auth, /api/admin, /api/certificates
    │   └── server.js
    └── frontend/         → React + Vite + Tailwind (port 5174)
        └── src/
            └── pages/    → CertificateSearch, AdminLogin, AdminDashboard
```

---

## 🔑 API Endpoints

### Job Portal (`localhost:5000`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | — | Register user |
| POST | /api/auth/login | — | Login |
| GET | /api/jobs | — | List jobs (filterable) |
| POST | /api/jobs | Employer | Create job |
| PUT | /api/jobs/:id | Employer | Update job |
| DELETE | /api/jobs/:id | Employer | Delete job |
| POST | /api/applications | Seeker | Apply for job |
| GET | /api/applications/seeker | Seeker | My applications |
| GET | /api/applications/employer | Employer | All applicants |
| PUT | /api/applications/:id/status | Employer | Update status |
| GET/PUT | /api/profile/seeker | Seeker | Profile + resume |
| GET/PUT | /api/profile/employer | Employer | Company profile |

### Certificate System (`localhost:5001`)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/create-admin | — | First-time admin setup |
| POST | /api/auth/login | — | Admin login |
| POST | /api/admin/upload | Admin | Upload Excel file |
| GET | /api/admin/certificates | Admin | List all certs |
| DELETE | /api/admin/certificates/:id | Admin | Delete cert |
| GET | /api/certificates/:id | — | Search by cert ID |
| POST | /api/certificates/:id/log-download | — | Log PDF download |

---

## 🗃️ Excel Upload Format (Certificate System)

| Column | Type | Required |
|--------|------|----------|
| certificate_id | String (unique) | ✅ |
| student_name | String | ✅ |
| internship_domain | String | ✅ |
| start_date | DD/MM/YYYY | ✅ |
| end_date | DD/MM/YYYY | ✅ |
| duration_weeks | Number | Optional |
| grade / performance | String | Optional |

---

## 🚢 Deployment

- **Backend**: Deploy to [Render.com](https://render.com) or [Railway.app](https://railway.app)
- **Frontend**: Deploy to [Vercel](https://vercel.com)
- Set `MONGODB_URI` to your Atlas connection string in production
- Update `VITE_API_URL` in frontend `.env` to your deployed backend URL

---

*Amdox · support@amdox.in*
