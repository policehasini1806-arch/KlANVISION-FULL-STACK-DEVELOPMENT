# Job Portal & Recruitment Management System

React (Vite) + Spring Boot 3 (Java 17) + MySQL.

## Run
1. Set your MySQL password in `backend/src/main/resources/application.properties` (database `jobportal_db` is created automatically).
2. Backend: `cd backend && mvn spring-boot:run` → http://localhost:8080
3. Frontend: `cd frontend && npm install && npm run dev` → http://localhost:5173

Default admin: **admin@jobportal.com / admin123** (seeded on first start).

## Roles
| Role | Can do |
|------|--------|
| Admin | Add/delete companies, delete candidates, delete jobs |
| Company | Post, edit, close/reopen, delete own jobs; view applicants, download resumes, set status (Applied → Shortlisted → Interview → Selected / Rejected). Created by Admin (default password `company123`) |
| Candidate | Self-register, search jobs (title / skill / company / location), view details, apply with resume, track status |
| Visitor | Browse and search jobs |

## Resume storage
Uploaded resumes (PDF/DOC/DOCX, max 5 MB) are saved on disk in `backend/uploads/resumes/<uuid>.<ext>`
(folder set by `app.upload-dir`). Only the relative path (`resumes/<uuid>.pdf`) and the original file name are stored in `job_applications`.
Download: `GET /api/applications/{id}/resume`. To use S3 or similar later, replace `FileStorageService`.

## Validation / duplicates
- Bean Validation on all request DTOs (email, 10-digit phone, experience range, salary ≥ 0, etc.).
- Duplicate applications blocked by a service check plus a DB unique constraint on (job_id, candidate_id).
- Closed jobs can't receive applications; deleting a job/candidate/company also removes related applications and resume files.

## API summary
- Auth: `POST /api/auth/login`, `POST /api/auth/register`
- `GET/POST/DELETE /api/companies`, `GET/DELETE /api/candidates`
- Jobs: `GET /api/jobs`, `GET /api/jobs/search?title=&skill=&company=&location=`, `GET /api/jobs/{id}`, `GET /api/jobs/company/{id}`, `POST /api/jobs`, `PUT /api/jobs/{id}`, `PUT /api/jobs/{id}/status?status=OPEN|CLOSED`, `DELETE /api/jobs/{id}`
- Applications: `POST /api/applications` (multipart: jobId, candidateId, coverNote, resume), `GET /api/applications/candidate/{id}`, `GET /api/applications/company/{id}`, `PUT /api/applications/{id}/status?status=`, `GET /api/applications/{id}/resume`

## Production notes
Role checks are enforced in the UI routes; add Spring Security + JWT so the API enforces roles and ownership too.
