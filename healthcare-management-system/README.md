# Smart Healthcare Appointment & Management System

React (Vite) + Spring Boot 3 (Java 17) + MySQL.

## Setup
### 1. Database
Install MySQL. The database `healthcare_db` is created automatically.
Edit `backend/src/main/resources/application.properties` and set your MySQL password.

### 2. Backend (port 8080)
```
cd backend
mvn spring-boot:run
```
Tables `users`, `patients`, `doctors`, `appointments` are created automatically (JPA `ddl-auto=update`).
A default admin is seeded: **admin@health.com / admin123**.

### 3. Frontend (port 5173)
```
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## Roles
| Role    | Can do |
|---------|--------|
| Admin   | Add/delete doctors, search doctors, view all appointments, complete/cancel, history |
| Doctor  | View own upcoming appointments, mark Completed, cancel, history (login created by Admin; default password `doctor123`) |
| Patient | Self-register, search doctors, book, reschedule, cancel, view history |

## Key rules
- **No double booking**: `AppointmentService.book/reschedule` checks (doctor + date + time slot) against active (Scheduled/Rescheduled) appointments; cancelled slots can be re-booked. Booked slots are greyed out in the UI.
- Statuses: SCHEDULED, COMPLETED, CANCELLED, RESCHEDULED.
- Validation: Jakarta Bean Validation on DTOs (email, 10-digit phone, age range, future date, HH:mm slot) + frontend checks.
- Passwords are BCrypt hashed.

## API summary
- `POST /api/auth/login`, `POST /api/auth/register`
- `GET/POST /api/doctors`, `GET /api/doctors/search?q=`, `DELETE /api/doctors/{id}`
- `GET /api/patients`
- `POST /api/appointments`, `GET /api/appointments[/patient/{id}|/doctor/{id}|/booked]`
- `PUT /api/appointments/{id}/cancel | /status?status= | /reschedule`

## Production notes
Role checks currently happen in the UI routes; for production add Spring Security with JWT so the API itself enforces roles.
