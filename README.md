# Price Academy

Full-stack platform for an educational academy — a public marketing site backed by a secured admin panel for managing programs, teachers, lesson content, quizzes, and student success stories.

**Live demo:** [splendid-custard-9e7dce.netlify.app](https://splendid-custard-9e7dce.netlify.app)

`Java 21` · `Spring Boot 3.5` · `Spring Security (JWT)` · `PostgreSQL` · `React 19` · `Vite` · `Tailwind CSS` · `Docker`

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [API Reference](#api-reference)
- [Security](#security)
- [Getting Started](#getting-started)
- [Testing](#testing)
- [Deployment](#deployment)
- [Author](#author)

## Overview

Price Academy is organized as a monorepo with two independently deployable applications sharing one codebase:

- **`price-academy-backend`** — a Spring Boot REST API that owns all business logic, data persistence, authentication, and file storage.
- **`price-academy-frontend`** — a React SPA that renders the public website and a role-protected admin dashboard, consuming the backend exclusively through its REST API.

The backend is deployed as a Docker container with a PostgreSQL database (Aiven Cloud) and S3-compatible object storage (Railway Bucket) for uploaded images. The frontend is deployed to Netlify.

## Features

**Public site**
- Programs, teachers, lesson samples, lesson explanation videos, lesson schedules, entertainment content, quizzes, and student success stories
- Server-driven pagination on every listing endpoint
- Homepage vs. full-page content control per entity via `active`, `displayOrder`, and homepage-specific ordering fields
- Interactive quizzes with per-program filtering
- Teacher photo and student achievement image delivery through the backend's file storage layer

**Admin panel**
- JWT-protected admin login with a dedicated dashboard
- Full CRUD management screens for programs, teachers, lesson samples, lesson videos, quizzes, entertainment, and student success entries
- Multipart image upload (teacher photos, student/achievement images) alongside structured form data in a single request

**Backend engineering**
- Clean, module-per-domain package structure (`program`, `teacher`, `quiz`, `studentsuccess`, `lessonsample`, `lessonexplanation`, `lessonschedule`, `entertainment`, `auth`, `admin`, `storage`)
- Consistent `BaseResponse<T>` envelope and centralized `GlobalExceptionHandler` across all endpoints
- Method-level authorization (`@PreAuthorize`) enforced on top of stateless JWT filtering
- Automatic admin account seeding on startup from externalized configuration
- OpenAPI/Swagger documentation generated directly from the controllers
- Integration and unit tests covering services, web layers, storage, and security/CORS configuration

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 3.5, Spring Web, Spring Data JPA, Spring Security, Bean Validation, Lombok |
| Auth | JWT (`jjwt` 0.12), BCrypt password hashing, stateless sessions, role-based method security |
| Database | PostgreSQL (Aiven Cloud) |
| Storage | AWS SDK v2 (S3-compatible, Railway Bucket) for teacher and student images |
| API Docs | springdoc-openapi / Swagger UI |
| Frontend | React 19, React Router 7, Vite 8, Tailwind CSS 4, lucide-react |
| Testing | JUnit 5, Spring Boot Test, Spring Security Test |
| Infra | Docker (multi-stage build), Netlify (frontend), containerized backend deployment |

## Architecture

```text
price-academy/
├── price-academy-backend/
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/java/com/priceacademy/backend/
│       ├── admin/              # admin entity + startup seeding
│       ├── auth/                # login, JWT issuing/validation, auth filter
│       ├── common/              # BaseEntity, BaseResponse, GlobalExceptionHandler
│       ├── config/              # security, JWT, admin, OpenAPI, S3 configuration
│       ├── program/             # programs CRUD + public lookups
│       ├── teacher/              # teachers CRUD + image upload
│       ├── lessonsample/        # lesson sample content
│       ├── lessonexplanation/   # lesson explanation videos
│       ├── lessonschedule/      # program-linked lesson schedules
│       ├── quiz/                 # quizzes, scoped by program
│       ├── studentsuccess/      # success stories with multipart image upload
│       ├── entertainment/       # entertainment content
│       └── storage/              # S3-backed file storage abstraction
│
└── price-academy-frontend/
    └── src/
        ├── components/          # public site + admin UI components
        ├── pages/                 # route-level pages, including /admin/*
        ├── services/              # one fetch-based service per backend resource
        ├── context/                # admin auth context
        └── utils/                   # pagination and shared helpers
```

## API Reference

All responses are wrapped in a consistent envelope:

```json
{
  "success": true,
  "message": "Success",
  "data": { }
}
```

| Resource | Base path | Public | Admin-only |
|---|---|---|---|
| Auth | `/api/auth` | login | — |
| Programs | `/api/programs` | read | create, update, delete |
| Teachers | `/api/teachers` | read | create, update, delete |
| Teacher Images | `/api/teacher-images` | read | upload |
| Lesson Samples | `/api/lesson-samples` | read | create, update, delete |
| Lesson Explanations | `/api/lesson-explanations` | read | create, update, delete |
| Lesson Schedules | `/api/lesson-schedules` | read | create, update, delete |
| Quizzes | `/api/quizzes` | read | create, update, delete |
| Entertainment | `/api/entertainments` | read | create, update, delete |
| Student Success | `/api/student-success` | read | create, update, delete (multipart) |

When the backend is running locally:
- Swagger UI: `http://localhost:8080/swagger-ui/index.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

## Security

- Stateless JWT authentication with a dedicated `JwtAuthenticationFilter`
- Passwords hashed with BCrypt
- Fine-grained authorization: public `GET` endpoints are explicitly whitelisted per resource, all mutating endpoints require `ROLE_ADMIN` via `@PreAuthorize`
- CORS locked to known origins (the deployed frontend and local dev server)
- Admin credentials seeded from externalized configuration rather than hardcoded

## Getting Started

### Prerequisites
- Java 21+
- Node.js and npm
- A PostgreSQL database (local or hosted)

### 1. Configure environment

```bash
cp .env.example .env
```

`.env.example` covers database and S3-compatible storage credentials:

```env
DB_URL=jdbc:postgresql://<host>:<port>/<database>?sslmode=require
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password

S3_ENDPOINT=https://storage.railway.app
S3_ACCESS_KEY=your_bucket_access_key
S3_SECRET_KEY=your_bucket_secret_key
S3_BUCKET_NAME=your_bucket_name
S3_REGION=auto
```

JWT and admin-seed configuration (secret, expirations, seeded admin email/password) are supplied through `application-local.yaml` or environment variables — never commit real values.

### 2. Run the backend

```bash
cd price-academy-backend
./mvnw spring-boot:run
```

API available at `http://localhost:8080`.

### 3. Run the frontend

```bash
cd price-academy-frontend
npm install
npm run dev
```

The dev server proxies `/api` to `http://localhost:8080`, so no CORS setup is needed locally. App available at `http://localhost:5173`.

### Docker (backend)

```bash
cd price-academy-backend
docker build -t price-academy-backend .
docker run -p 8080:8080 --env-file ../.env price-academy-backend
```

## Testing

```bash
cd price-academy-backend
./mvnw test
```

Coverage includes service-layer integration tests, web-layer integration tests, and dedicated security/CORS configuration tests.

## Deployment

- **Frontend:** deployed to Netlify.
- **Backend:** containerized with a multi-stage Docker build (`eclipse-temurin:21-jdk` → `eclipse-temurin:21-jre`) and deployed against a managed Postgres instance and S3-compatible bucket.

## Author

**Polad Gadirli** — .NET / Java Backend Developer
[GitHub](https://github.com/poladgadirli) · [LinkedIn](https://linkedin.com/in/polad-gadirli)
