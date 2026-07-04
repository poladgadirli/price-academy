diff --git a/README.md b/README.md
index 2e823ce99c9574fbad0c63ce181f5bcbe25658a4..dcc97ced3966a2f53d776b60d110940091d11fc9 100644
--- a/README.md
+++ b/README.md
@@ -1,153 +1,346 @@
 # Price Academy
 
-Price Academy is a course website project for managing and presenting educational services, teachers, lesson samples, lesson explanation videos, schedules, quizzes, entertainment content, and contact information.
+Price Academy is a full-stack learning platform for publishing and managing educational programs, teachers, lesson samples, lesson explanations, entertainment content, media uploads, and public-facing academy information.
 
-The project is structured as a monorepo. The backend is currently being developed first, and the frontend will be added later.
+The repository is organized as a monorepo with a Spring Boot backend, a React/Vite frontend, and Docker support for local infrastructure.
 
-## Project Structure
+## Table of Contents
+
+- [Project Status](#project-status)
+- [Tech Stack](#tech-stack)
+- [Repository Structure](#repository-structure)
+- [Core Features](#core-features)
+- [Backend Overview](#backend-overview)
+- [Frontend Overview](#frontend-overview)
+- [Prerequisites](#prerequisites)
+- [Environment Variables](#environment-variables)
+- [Local Development](#local-development)
+- [Available Scripts and Commands](#available-scripts-and-commands)
+- [API Documentation](#api-documentation)
+- [Content Visibility Rules](#content-visibility-rules)
+- [Git Workflow](#git-workflow)
+- [Security Notes](#security-notes)
+
+## Project Status
+
+The backend already contains the foundation for authentication, admin seeding, JWT security, OpenAPI documentation, MinIO-backed file storage, and CRUD-style modules for several academy content areas.
+
+The frontend is currently a Vite React application scaffold and is ready to be connected to the backend API as pages and UI components are implemented.
+
+## Tech Stack
+
+### Backend
+
+- Java 21
+- Spring Boot 3.5.x
+- Maven Wrapper
+- Spring Web
+- Spring Data JPA
+- Spring Security
+- Bean Validation
+- Lombok
+- PostgreSQL driver
+- JWT authentication with `jjwt`
+- Springdoc OpenAPI / Swagger UI
+- MinIO Java SDK
+
+### Frontend
+
+- React 19
+- Vite 8
+- ESLint
+- npm
+
+### Infrastructure
+
+- Docker Compose
+- MinIO object storage
+- PostgreSQL database expected for backend persistence
+
+## Repository Structure
 
 ```text
 price-academy/
+├── .env.example
+├── docker-compose.yml
+├── README.md
 ├── price-academy-backend/
-└── price-academy-frontend/   # planned
-Backend
+│   ├── mvnw
+│   ├── pom.xml
+│   └── src/main/
+│       ├── java/com/priceacademy/backend/
+│       └── resources/application.yaml
+└── price-academy-frontend/
+    ├── package.json
+    ├── vite.config.js
+    └── src/
+```
+
+## Core Features
+
+- Admin login with JWT bearer tokens
+- Automatic admin user seeding from configuration
+- Stateless API security
+- Public read endpoints for supported content modules
+- Admin-protected create, update, and delete operations for secured modules
+- Program management
+- Teacher management
+- Teacher image upload support through MinIO
+- Lesson sample management
+- Lesson explanation video/content management
+- Entertainment content management
+- Consistent API response wrapper
+- Global exception handling
+- Swagger UI for API exploration
+
+## Backend Overview
+
+Backend source code lives in `price-academy-backend/`.
+
+Important packages include:
+
+- `admin` - admin user entity, repository, and startup seeder
+- `auth` - login endpoint, JWT generation, and JWT authentication filter
+- `common` - shared base entity, response wrapper, and exception handling
+- `config` - security, OpenAPI, JWT/admin properties, and MinIO configuration
+- `program` - program CRUD and lookup endpoints
+- `teacher` - teacher CRUD, card/detail responses, and image upload endpoint
+- `lessonsample` - lesson sample content endpoints
+- `lessonexplanation` - lesson explanation content endpoints
+- `entertainment` - entertainment content endpoints
+- `storage` - file storage abstraction and MinIO implementation
+
+The backend application starts on port `8080` by default.
+
+## Frontend Overview
+
+Frontend source code lives in `price-academy-frontend/`.
+
+The current app is a React/Vite starter. It can be run independently while backend development continues, then expanded into the public website and admin interface.
+
+## Prerequisites
+
+Install the following tools before running the project locally:
+
+- Java 21+
+- Node.js and npm
+- Docker and Docker Compose
+- PostgreSQL, or access to a PostgreSQL instance
+
+## Environment Variables
+
+Copy the example environment file before starting local infrastructure:
+
+```bash
+cp .env.example .env
+```
+
+The root `.env.example` currently defines MinIO credentials used by Docker Compose:
+
+```env
+MINIO_ROOT_USER=admin
+MINIO_ROOT_PASSWORD=password123
+```
+
+The backend also requires runtime configuration for database, JWT, admin, and MinIO settings. Provide these through an `application-local.yaml`, shell environment variables, IDE run configuration, or another Spring-supported configuration source.
 
-Backend folder:
+Common backend configuration keys:
 
-price-academy-backend/
+```yaml
+spring:
+  datasource:
+    url: jdbc:postgresql://localhost:5432/price_academy
+    username: postgres
+    password: postgres
+  jpa:
+    hibernate:
+      ddl-auto: update
 
-The backend is built with:
+app:
+  admin:
+    email: admin@example.com
+    password: change-me
 
-Java 21
-Spring Boot
-Maven
-PostgreSQL
-Spring Web
-Spring Data JPA
-Spring Security
-Lombok
-Validation
-Main Website Sections
+jwt:
+  secret: replace-with-a-long-random-secret
+  access-expiration: 3600000
+  refresh-expiration: 604800000
 
-The website will include these main sections:
+minio:
+  endpoint: http://localhost:9000
+  access-key: admin
+  secret-key: password123
+  bucket-name: price-academy
+```
 
-Services
-Lesson Samples
-Lesson Explanation Videos
-Teachers
-Team
-Schedule
-Quizzes
-Entertainment
-Contact
-Location
-Homepage Logic
+> Do not commit real secrets, passwords, tokens, or local-only configuration files.
 
-The homepage will not display all content from every section.
-Instead, it will show selected content from the most important sections.
+## Local Development
 
-Homepage sections:
+### 1. Start local infrastructure
 
-Services
-Lesson Samples
-Lesson Explanation Videos
-Teachers
-Contact
-Location
+```bash
+docker compose up -d
+```
 
-For content-based sections, the homepage will display only the first 3 selected active items.
+This starts MinIO:
 
-Examples:
+- API: <http://localhost:9000>
+- Console: <http://localhost:9001>
 
-3 selected services
-3 selected lesson samples
-3 selected lesson explanation videos
-3 selected teachers
+### 2. Start PostgreSQL
 
-Each section will also have its own separate page where all related content can be viewed with pagination.
+Start PostgreSQL locally or through your preferred database setup, then create a database for the backend, for example:
 
-Content Visibility Logic
+```sql
+CREATE DATABASE price_academy;
+```
 
-Most content entities will use these fields:
+### 3. Run the backend
 
-isActive
-showOnHomepage
-displayOrder
-homeOrder
-Field Meanings
-isActive
+```bash
+cd price-academy-backend
+./mvnw spring-boot:run
+```
 
-Controls whether the content is visible on the website at all.
+Backend URL:
 
-showOnHomepage
+```text
+http://localhost:8080
+```
+
+### 4. Run the frontend
+
+Open a second terminal:
+
+```bash
+cd price-academy-frontend
+npm install
+npm run dev
+```
+
+Vite will print the local frontend URL, typically:
+
+```text
+http://localhost:5173
+```
+
+## Available Scripts and Commands
+
+### Backend
+
+```bash
+cd price-academy-backend
+./mvnw spring-boot:run      # start the API
+./mvnw test                 # run backend tests
+./mvnw clean package        # build the backend artifact
+```
+
+### Frontend
+
+```bash
+cd price-academy-frontend
+npm run dev                 # start Vite dev server
+npm run build               # build production assets
+npm run lint                # run ESLint
+npm run preview             # preview production build locally
+```
+
+### Docker
+
+```bash
+docker compose up -d        # start services in the background
+docker compose down         # stop services
+docker compose down -v      # stop services and remove volumes
+```
+
+## API Documentation
 
-Controls whether the content is allowed to appear on the homepage.
+When the backend is running, OpenAPI documentation is available at:
 
-displayOrder
+- Swagger UI: <http://localhost:8080/swagger-ui/index.html>
+- OpenAPI JSON: <http://localhost:8080/v3/api-docs>
 
-Controls the order of content on its own full page.
+Authentication endpoint:
 
-homeOrder
+```http
+POST /api/auth/login
+```
 
-Controls the order of selected content on the homepage.
+Use the returned token as a bearer token for admin-protected endpoints:
 
-Homepage Content Rule
+```http
+Authorization: Bearer <token>
+```
 
-For the homepage:
+Current API areas include:
 
-isActive = true
+- `/api/auth`
+- `/api/programs`
+- `/api/teachers`
+- `/api/teacher-images`
+- `/api/lesson-samples`
+- `/api/lesson-explanations`
+- `/api/entertainments`
+
+## Content Visibility Rules
+
+Content modules are designed around public visibility and ordering controls.
+
+Typical content fields include:
+
+- `active` / `isActive` - whether content is visible on the public website
+- `showOnHomepage` - whether content can appear in homepage sections
+- `displayOrder` - ordering on full listing pages
+- `homeOrder` - ordering for homepage-selected content
+
+Homepage content should generally follow this rule:
+
+```text
+active = true
 showOnHomepage = true
 order by homeOrder ascending
 limit 3
+```
 
-For full section pages:
+Full listing pages should generally follow this rule:
 
-isActive = true
+```text
+active = true
 order by displayOrder ascending
-pagination enabled
-Planned Backend Modules
-Auth
-Services
-Teachers
-Lesson Samples
-Lesson Videos
-Home
-Contact
-Location
-Team
-Schedule
-Quizzes
-Entertainment
-Branch Strategy
-main      - stable code
-develop   - active development
-feature/* - feature branches
+pagination enabled where appropriate
+```
+
+## Git Workflow
+
+Recommended branch strategy:
+
+```text
+main        stable code
+develop     active development
+feature/*   feature branches
+fix/*       bug fixes
+```
 
 Example feature branches:
 
-feature/project-structure
-feature/auth
-feature/services
-feature/teachers
-feature/lesson-samples
-feature/lesson-videos
-feature/home
-Notes
+- `feature/auth`
+- `feature/programs`
+- `feature/teachers`
+- `feature/lesson-samples`
+- `feature/lesson-explanations`
+- `feature/frontend-homepage`
+
+## Security Notes
 
 Do not commit:
 
-Secrets
-Passwords
-API keys
-Local environment files
-Generated build folders
-IDE-specific files
-
-Examples of files that should not be committed:
-
-.env
-application-local.yml
-application-local.yaml
-target/
-.idea/
-.vscode/
\ No newline at end of file
+- `.env` files with real credentials
+- `application-local.yaml` or other local secret configuration files
+- Passwords
+- API keys
+- JWT secrets
+- Generated build folders such as `target/` and `dist/`
+- IDE-specific files unless intentionally shared by the team
+
+Use strong secrets for JWT signing and admin passwords in every non-local environment.
