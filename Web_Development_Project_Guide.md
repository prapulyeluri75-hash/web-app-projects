# Web Development Projects — Complete Build Guide
**Job Listing Portal + Certificate Verification System**
*Prepared by Amdox | support@amdox.in*

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Requirements — Job Listing Portal](#3-requirements--job-listing-portal)
4. [Requirements — Certificate Verification System](#4-requirements--certificate-verification-system)
5. [Shared Non-Functional Requirements](#5-shared-non-functional-requirements)
6. [Step-by-Step Build Guide](#6-step-by-step-build-guide)
   - [Phase 1 — Project Setup](#phase-1--project-setup--environment)
   - [Phase 2 — Backend API & Auth](#phase-2--backend--api--authentication)
   - [Phase 3 — Database Models](#phase-3--database-models--schemas)
   - [Phase 4 — Frontend Core UI](#phase-4--frontend--core-ui)
   - [Phase 5 — Job Portal Features](#phase-5--job-listing-portal-features)
   - [Phase 6 — Certificate System Features](#phase-6--certificate-verification-system-features)
   - [Phase 7 — Testing & QA](#phase-7--integration--testing--qa)
   - [Phase 8 — Deployment](#phase-8--deployment--go-live)
7. [Project Timeline Summary](#7-project-timeline-summary)

---

## 1. Project Overview

This document covers the full software requirements and step-by-step build guide for two MERN-stack web applications:

- **Job Listing Portal** — Connects job seekers with employers through a unified platform with role-based dashboards, job search, and application tracking.
- **Certificate Verification System** — Allows admins to bulk-upload internship certificate data and students to search, view, and download their certificates by ID.

| Field | Details |
|---|---|
| Version | 1.0 |
| Prepared By | Amdox Development Team |
| Contact | support@amdox.in |
| Status | Draft |

---

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React.js (Vite) | SPA, component-based UI |
| Backend | Node.js + Express.js | REST API, routing, middleware |
| Database | MongoDB + Mongoose | NoSQL storage, schema validation |
| Authentication | JWT + bcrypt | Token-based auth, password hashing |
| File Handling | Multer | Resume & Excel file uploads |
| PDF Generation | jsPDF / html2canvas | Certificate generation & download |
| Excel Parsing | xlsx (SheetJS) | Bulk student data import |
| Styling | Tailwind CSS | Responsive utility-first CSS |
| Deployment | Vercel (frontend) + Render (backend) | Cloud hosting |
| Version Control | Git + GitHub | Source management |

---

## 3. Requirements — Job Listing Portal

### 3.1 Description
A dynamic web application that bridges job seekers and employers. It supports full job lifecycle management from posting to application tracking with real-time notifications and role-based dashboards.

### 3.2 User Roles

| Role | Permissions |
|---|---|
| Guest | Browse public listings, register/login |
| Job Seeker | Create profile, upload resume, search & apply, track applications |
| Employer | Create company profile, post/edit/delete listings, review applicants |
| Admin | Manage all users, listings, and system settings |

### 3.3 Functional Requirements

| # | Feature | Description | Priority |
|---|---|---|---|
| 1 | User Registration & Login | Email/password auth with JWT session tokens | Must Have |
| 2 | Job Seeker Profile | Personal info, resume upload (PDF), contact details | Must Have |
| 3 | Employer Profile | Company name, logo, description, contact info | Must Have |
| 4 | Job Listings (CRUD) | Create, edit, delete listings with full job details | Must Have |
| 5 | Advanced Job Search | Filter by keyword, location, job type, salary range | Must Have |
| 6 | Job Application | Apply directly via portal; attach profile + resume | Must Have |
| 7 | Application Tracking | Employers view applicants; seekers track status | Must Have |
| 8 | Seeker Dashboard | Applied jobs, saved listings, profile completion | Must Have |
| 9 | Employer Dashboard | Active listings, applicant counts, manage postings | Must Have |
| 10 | Real-time Notifications | Email/in-app alerts for application status changes | Should Have |
| 11 | Saved Jobs | Job seekers can bookmark/save listings | Should Have |
| 12 | Company Reviews | Job seekers can rate employers | Nice to Have |

### 3.4 Database Schema

```
Users            → _id, name, email, passwordHash, role, createdAt
JobSeekerProfile → userId, bio, skills[], resumeUrl, location, phone
EmployerProfile  → userId, companyName, logoUrl, industry, website
JobListings      → _id, title, description, qualifications, location,
                   salaryMin, salaryMax, type, employerId, status
Applications     → _id, jobId, seekerId, status, appliedAt, coverNote
```

---

## 4. Requirements — Certificate Verification System

### 4.1 Description
A MERN-based web application enabling admins to bulk-upload internship certificate data via Excel and allowing students to search, view, and download certificates using a unique Certificate ID.

### 4.2 User Roles

| Role | Permissions |
|---|---|
| Admin | Upload Excel files, manage certificate records, view all data |
| Student | Search by Certificate ID, view and download certificate as PDF |

### 4.3 Functional Requirements

| # | Feature | Description | Priority |
|---|---|---|---|
| 1 | Admin Authentication | Secure admin login with session management | Must Have |
| 2 | Excel Upload | Bulk import student data from .xlsx via Multer | Must Have |
| 3 | Data Validation | Check duplicate IDs, missing fields on import | Must Have |
| 4 | Certificate Search | Student searches by unique Certificate ID | Must Have |
| 5 | Certificate Display | Show pre-filled certificate with student details | Must Have |
| 6 | PDF Download | Generate and download certificate as PDF | Must Have |
| 7 | MongoDB Storage | Secure storage of all certificate records | Must Have |
| 8 | Student Account | Optional account to view past certificates | Should Have |
| 9 | Audit Log | Track who downloaded what and when | Nice to Have |

### 4.4 Excel File Schema

| Column Name | Data Type | Required |
|---|---|---|
| certificate_id | String (Unique) | Yes |
| student_name | String | Yes |
| internship_domain | String | Yes |
| start_date | Date (DD/MM/YYYY) | Yes |
| end_date | Date (DD/MM/YYYY) | Yes |
| duration_weeks | Number | Optional |
| grade / performance | String | Optional |

### 4.5 Database Schema

```
Admins       → _id, name, email, passwordHash, role
Certificates → _id, certificateId (unique), studentName, domain,
               startDate, endDate, uploadedAt
DownloadLogs → _id, certificateId, ipAddress, downloadedAt
```

---

## 5. Shared Non-Functional Requirements

| Requirement | Specification |
|---|---|
| Security | HTTPS enforced; JWT expiry; bcrypt hashing; CORS configured |
| Performance | API response < 500ms; page load < 3 seconds |
| Scalability | Horizontal scaling via containerized deployment |
| Accessibility | WCAG 2.1 AA compliance |
| Browser Support | Chrome, Firefox, Edge, Safari (latest 2 versions) |
| Mobile Responsive | Fully usable on screens 320px and above |
| Error Handling | Graceful messages; no raw stack traces exposed |
| Logging | Server-side logging via Morgan / Winston |

---

## 6. Step-by-Step Build Guide

> **Total Estimated Time:** ~30 Working Days | **Team:** 2–3 Developers

---

### Phase 1 — Project Setup & Environment
**Duration: 1 Day**

#### Prerequisites
- Install Node.js v18+ from [nodejs.org](https://nodejs.org)
- Install MongoDB Community or create a [MongoDB Atlas](https://mongodb.com/atlas) account
- Install Git and create GitHub repositories (one per project)
- Install VS Code with ESLint, Prettier, and MongoDB extensions
- Install Postman for API testing

#### Folder Structure
```
project-name/
├── backend/
│   ├── config/           # DB connection, env config
│   ├── controllers/      # Route business logic
│   ├── middleware/        # Auth, error handling
│   ├── models/           # Mongoose schemas
│   ├── routes/           # Express routers
│   └── server.js         # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route-level pages
│   │   ├── context/      # Auth & global context
│   │   └── App.jsx
│   └── package.json
└── .env                   # Environment variables
```

#### Tasks

| # | Task | Est. Time |
|---|---|---|
| 1 | Initialize Git repositories for both projects on GitHub | 2 hrs |
| 2 | Set up Node.js backend: `npm init`, install express, mongoose, dotenv, cors, bcryptjs, jsonwebtoken | 1 hr |
| 3 | Create React frontend with Vite: `npm create vite@latest`, install tailwindcss, axios, react-router-dom | 1 hr |
| 4 | Configure `.env` file with PORT, MONGODB_URI, JWT_SECRET | 30 min |
| 5 | Set up MongoDB Atlas cluster and whitelist IP address | 1 hr |
| 6 | Configure ESLint and Prettier with shared config | 30 min |

---

### Phase 2 — Backend — API & Authentication
**Duration: 4–5 Days**

#### 2.1 Express Server Setup
- Create `server.js` with middleware: `express.json()`, `cors()`, `morgan`
- Connect to MongoDB using `mongoose.connect()`
- Add global error handler middleware

#### 2.2 Authentication System (Shared by Both Projects)
```js
// Install dependencies
npm install bcryptjs jsonwebtoken

// Auth endpoints
POST /api/auth/register  → hash password, save user, return JWT
POST /api/auth/login     → validate credentials, return JWT

// Middleware
authMiddleware.js → verify JWT, attach user to req.user
```

#### 2.3 Job Listing Portal — API Routes

| # | Endpoint | Description | Est. Time |
|---|---|---|---|
| 1 | `GET /api/jobs` | List all jobs with query filters | 3 hrs |
| 2 | `POST /api/jobs` | Employer creates a listing (protected) | 2 hrs |
| 3 | `PUT /api/jobs/:id` | Employer edits their listing | 1 hr |
| 4 | `DELETE /api/jobs/:id` | Employer removes listing | 1 hr |
| 5 | `POST /api/applications` | Job seeker submits application | 2 hrs |
| 6 | `GET /api/applications/employer` | Employer views all applicants | 2 hrs |
| 7 | `GET /api/applications/seeker` | Seeker views applied jobs | 1 hr |
| 8 | `PUT /api/profile/seeker` | Update seeker profile; Multer resume upload | 3 hrs |
| 9 | `PUT /api/profile/employer` | Update employer profile | 2 hrs |

#### 2.4 Certificate System — API Routes

| # | Endpoint | Description | Est. Time |
|---|---|---|---|
| 1 | `POST /api/admin/upload` | Admin uploads Excel; parse with xlsx library | 4 hrs |
| 2 | `GET /api/certificates/:id` | Student fetches certificate by unique ID | 2 hrs |
| 3 | `POST /api/certificates/generate-pdf` | Generate and stream PDF certificate | 4 hrs |
| 4 | `GET /api/admin/certificates` | Admin views all uploaded certificates | 2 hrs |
| 5 | `DELETE /api/admin/certificates/:id` | Admin removes a record | 1 hr |

---

### Phase 3 — Database Models & Schemas
**Duration: 2 Days**

#### 3.1 Job Listing Portal Models
```js
// User.js
{ name, email, passwordHash, role: ['seeker', 'employer', 'admin'] }

// JobSeekerProfile.js
{ userId (ref), bio, skills[], resumeUrl, location, phone }

// EmployerProfile.js
{ userId (ref), companyName, industry, website, logoUrl }

// Job.js
{ title, description, qualifications, responsibilities,
  location, salaryMin, salaryMax, type, employerId (ref), status }

// Application.js
{ jobId (ref), seekerId (ref), status, appliedAt, coverNote }
```

#### 3.2 Certificate System Models
```js
// Admin.js
{ name, email, passwordHash }

// Certificate.js
{ certificateId (unique), studentName, domain, startDate, endDate, uploadBatch }

// DownloadLog.js
{ certificateId, ipAddress, downloadedAt }
```

#### 3.3 Validation Rules
- All emails must pass regex validation before saving
- `certificateId` must be unique — use MongoDB unique index
- Job salary fields must be numeric; `salaryMin <= salaryMax`
- Excel import must validate all required columns before saving any records

| # | Task | Est. Time |
|---|---|---|
| 1 | Write all Mongoose schema files with validation rules and indexes | 4 hrs |
| 2 | Test schema validation using Postman with edge case inputs | 2 hrs |
| 3 | Add MongoDB indexes for frequently queried fields | 1 hr |
| 4 | Seed database with sample data for development testing | 1 hr |

---

### Phase 4 — Frontend — Core UI
**Duration: 5–6 Days**

#### 4.1 Routing & Navigation
- Set up React Router v6 with routes for all pages
- Create `ProtectedRoute` component for auth-guarded pages
- Implement `AuthContext` with `useContext` for global auth state

#### 4.2 Shared UI Components
- `Navbar` with role-based navigation links
- `Footer` with contact info
- `LoadingSpinner` and `ErrorMessage` components
- `Modal` for confirmations and alerts
- Reusable `FormInput` and `FormButton` components
- `Pagination` component for job listings

#### 4.3 Authentication Pages

| # | Task | Est. Time |
|---|---|---|
| 1 | Register Page — name, email, password, role selector | 3 hrs |
| 2 | Login Page — email/password with JWT storage in context | 2 hrs |
| 3 | Forgot Password page | 2 hrs |
| 4 | Axios interceptors to auto-attach JWT to all API requests | 1 hr |

---

### Phase 5 — Job Listing Portal Features
**Duration: 5–6 Days**

#### 5.1 Job Search & Listings

| # | Task | Est. Time |
|---|---|---|
| 1 | Jobs listing page with card grid (title, company, location, salary) | 4 hrs |
| 2 | Search bar + filter sidebar (job type, location, salary range) | 4 hrs |
| 3 | Job detail page with full description and Apply button | 3 hrs |
| 4 | Pagination for job results (10 per page) | 2 hrs |
| 5 | Save Job bookmark functionality | 2 hrs |

#### 5.2 Job Seeker Dashboard

| # | Task | Est. Time |
|---|---|---|
| 1 | Seeker profile form: name, bio, skills, contact info | 3 hrs |
| 2 | PDF resume upload using FormData and Multer | 3 hrs |
| 3 | My Applications tab: job name, applied date, status badge | 3 hrs |
| 4 | Saved Jobs tab showing bookmarked listings | 2 hrs |

#### 5.3 Employer Dashboard

| # | Task | Est. Time |
|---|---|---|
| 1 | Employer profile form with company logo upload | 3 hrs |
| 2 | Job Posting form with all fields (rich text description) | 4 hrs |
| 3 | My Listings management table with edit/delete actions | 3 hrs |
| 4 | Applicants view: list per job with status dropdown | 4 hrs |
| 5 | Application status flow: Pending → Reviewed → Shortlisted → Rejected | 2 hrs |

---

### Phase 6 — Certificate Verification System Features
**Duration: 4–5 Days**

#### 6.1 Admin Panel

| # | Task | Est. Time |
|---|---|---|
| 1 | Admin Login page with secure form | 2 hrs |
| 2 | Excel Upload page with drag-and-drop file input | 3 hrs |
| 3 | Upload results display: success count, error rows, duplicate IDs | 3 hrs |
| 4 | Certificates management table with search, sort, and delete | 3 hrs |
| 5 | Upload history with batch date and record counts | 2 hrs |

#### 6.2 Student Certificate Search

| # | Task | Est. Time |
|---|---|---|
| 1 | Public search page with Certificate ID input | 2 hrs |
| 2 | Certificate preview card with all student details | 3 hrs |
| 3 | Styled HTML certificate template matching brand design | 4 hrs |
| 4 | PDF generation using jsPDF or html2canvas + jsPDF | 4 hrs |
| 5 | Download Certificate button with PDF stream | 2 hrs |
| 6 | Error message for invalid/unfound Certificate IDs | 1 hr |

#### 6.3 Excel Processing Logic (Backend)
```js
// Install
npm install xlsx

// Flow
1. Multer receives .xlsx file upload
2. xlsx.read() parses file into JSON array
3. Validate each row (missing fields, invalid dates, duplicate IDs)
4. Batch insert valid records: Certificate.insertMany(validRows)
5. Return import report: { total, inserted, skipped, errors[] }
```

---

### Phase 7 — Integration, Testing & QA
**Duration: 3 Days**

#### 7.1 API Testing

| # | Task | Est. Time |
|---|---|---|
| 1 | Test all auth endpoints (register, login, token expiry) with Postman | 2 hrs |
| 2 | Test job CRUD for all roles; verify authorization checks | 2 hrs |
| 3 | End-to-end flow: post job → apply → review → update status | 2 hrs |
| 4 | Test Excel upload with valid file, missing columns, duplicate IDs | 2 hrs |
| 5 | Test certificate search with valid ID, invalid ID, and empty input | 1 hr |
| 6 | Test PDF generation and verify downloaded file opens correctly | 1 hr |

#### 7.2 Frontend QA

| # | Task | Est. Time |
|---|---|---|
| 1 | Cross-browser testing: Chrome, Firefox, Edge, Safari | 2 hrs |
| 2 | Mobile responsiveness testing (375px, 768px, 1024px) | 2 hrs |
| 3 | Form validation: empty fields, invalid email, weak password | 2 hrs |
| 4 | Loading states and error handling for failed API calls | 1 hr |
| 5 | Verify protected routes redirect unauthenticated users | 1 hr |

#### 7.3 Security Checks
- Verify all protected routes reject requests without a valid JWT
- Test for NoSQL injection attempts in search inputs
- Confirm password hashes are never returned in API responses
- Verify CORS is restricted to allowed frontend origins only
- Confirm file uploads only accept `.pdf` (resumes) and `.xlsx` (Excel)

---

### Phase 8 — Deployment & Go-Live
**Duration: 2 Days**

#### 8.1 Environment Preparation
- Create production `.env` files with secure secrets — **never commit to Git**
- Add `.env` to `.gitignore`; document required variables in `README.md`
- Set `NODE_ENV=production` in backend deployment settings

#### 8.2 Backend Deployment (Render.com / Railway.app)

| # | Task | Est. Time |
|---|---|---|
| 1 | Deploy Node.js backend to Render.com or Railway.app | 2 hrs |
| 2 | Set all environment variables in deployment dashboard | 30 min |
| 3 | Enable auto-deploy from main branch via GitHub integration | 30 min |
| 4 | Test all API endpoints on live URL with Postman | 1 hr |

#### 8.3 Frontend Deployment (Vercel)

| # | Task | Est. Time |
|---|---|---|
| 1 | Build React app: `npm run build` — fix any build errors | 1 hr |
| 2 | Deploy to Vercel; set `VITE_API_URL` environment variable | 1 hr |
| 3 | Configure custom domain (if applicable) and enable HTTPS | 1 hr |
| 4 | Full smoke test on production: register, login, all major flows | 2 hrs |

#### 8.4 Post-Launch Checklist
- [ ] MongoDB Atlas IP whitelist includes deployment server IP
- [ ] MongoDB Atlas monitoring and alerts enabled
- [ ] Uptime monitoring set up (e.g., UptimeRobot — free tier)
- [ ] `README.md` written with setup instructions and API docs
- [ ] Final user acceptance testing completed with sample data
- [ ] v1.0.0 release tagged on GitHub

---

## 7. Project Timeline Summary

| Phase | Description | Duration | Cumulative |
|---|---|---|---|
| 1 | Project Setup & Environment | 1 day | Day 1 |
| 2 | Backend API & Authentication | 4–5 days | Day 2–6 |
| 3 | Database Models & Schemas | 2 days | Day 7–8 |
| 4 | Frontend Core UI | 5–6 days | Day 9–14 |
| 5 | Job Listing Portal Features | 5–6 days | Day 15–20 |
| 6 | Certificate System Features | 4–5 days | Day 21–25 |
| 7 | Integration & QA Testing | 3 days | Day 26–28 |
| 8 | Deployment & Go-Live | 2 days | Day 29–30 |

> **Total: ~30 Working Days | Team: 2–3 Developers | Stack: MERN**

---

*Amdox | support@amdox.in*
