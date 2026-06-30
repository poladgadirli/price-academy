# Price Academy

Price Academy is a course website project for managing and presenting educational services, teachers, lesson samples, lesson explanation videos, schedules, quizzes, entertainment content, and contact information.

The project is structured as a monorepo. The backend is currently being developed first, and the frontend will be added later.

## Project Structure

```text
price-academy/
├── price-academy-backend/
└── price-academy-frontend/   # planned
Backend

Backend folder:

price-academy-backend/

The backend is built with:

Java 21
Spring Boot
Maven
PostgreSQL
Spring Web
Spring Data JPA
Spring Security
Lombok
Validation
Main Website Sections

The website will include these main sections:

Services
Lesson Samples
Lesson Explanation Videos
Teachers
Team
Schedule
Quizzes
Entertainment
Contact
Location
Homepage Logic

The homepage will not display all content from every section.
Instead, it will show selected content from the most important sections.

Homepage sections:

Services
Lesson Samples
Lesson Explanation Videos
Teachers
Contact
Location

For content-based sections, the homepage will display only the first 3 selected active items.

Examples:

3 selected services
3 selected lesson samples
3 selected lesson explanation videos
3 selected teachers

Each section will also have its own separate page where all related content can be viewed with pagination.

Content Visibility Logic

Most content entities will use these fields:

isActive
showOnHomepage
displayOrder
homeOrder
Field Meanings
isActive

Controls whether the content is visible on the website at all.

showOnHomepage

Controls whether the content is allowed to appear on the homepage.

displayOrder

Controls the order of content on its own full page.

homeOrder

Controls the order of selected content on the homepage.

Homepage Content Rule

For the homepage:

isActive = true
showOnHomepage = true
order by homeOrder ascending
limit 3

For full section pages:

isActive = true
order by displayOrder ascending
pagination enabled
Planned Backend Modules
Auth
Services
Teachers
Lesson Samples
Lesson Videos
Home
Contact
Location
Team
Schedule
Quizzes
Entertainment
Branch Strategy
main      - stable code
develop   - active development
feature/* - feature branches

Example feature branches:

feature/project-structure
feature/auth
feature/services
feature/teachers
feature/lesson-samples
feature/lesson-videos
feature/home
Notes

Do not commit:

Secrets
Passwords
API keys
Local environment files
Generated build folders
IDE-specific files

Examples of files that should not be committed:

.env
application-local.yml
application-local.yaml
target/
.idea/
.vscode/