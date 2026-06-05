# Online Quiz Application

A full-stack online quiz platform built with **React.js + Bootstrap** (frontend) and **Spring Boot + MySQL** (backend).

---

## Features

| Role  | Capabilities |
|-------|-------------|
| User  | Register/Login, browse quizzes, attempt timed quizzes, view instant scores, track history |
| Admin | Full CRUD for quizzes & questions, view all users and result reports |

---

## Tech Stack

| Layer    | Technology |
|----------|-----------|
| Frontend | React 18, Vite, Bootstrap 5, Axios, React Router 6 |
| Backend  | Spring Boot 3.2, Spring Security (JWT), Spring Data JPA |
| Database | MySQL 8 (easy switch to PostgreSQL) |

---

## Project Structure

```
online-quiz-backend/
├── src/main/java/com/example/onlinequiz/
│   ├── controller/      # REST controllers
│   ├── service/         # Business logic
│   ├── repository/      # Spring Data JPA interfaces
│   ├── entity/          # JPA entities (DB tables)
│   ├── dto/             # Data Transfer Objects
│   ├── config/          # Security, CORS, Exception handler
│   └── security/        # JWT utils, filters, UserDetailsService
└── pom.xml

online-quiz-frontend/
├── src/
│   ├── components/      # Navbar
│   ├── pages/           # All page components
│   ├── services/        # Axios API calls + authService
│   ├── App.jsx          # Routes
│   └── main.jsx         # Entry point
└── package.json
```

---

## Setup & Run

### Prerequisites (what you need installed)

| Tool | Required | Download |
|------|----------|----------|
| Java 17+ | ✅ Already installed (Java 24 detected) | — |
| Maven | ✅ Auto-downloaded by `mvnw.cmd` wrapper | — |
| Node.js 18+ | ✅ Install if missing | https://nodejs.org |
| MySQL 8.x | ✅ Install if missing | https://dev.mysql.com/downloads/installer/ |

---

### Quickest Way — Use the Batch Files

Double-click the `.bat` files in this order:

#### Step 1 — Configure database password

Edit `online-quiz-backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root    # your MySQL username
spring.datasource.password=root    # your MySQL password
```

#### Step 2 — Start the Backend
Double-click **`start-backend.bat`**
- Downloads Maven automatically on first run
- Downloads all Java dependencies (~3-5 min first time)
- Server starts at **http://localhost:8080**
- Wait until you see: `Started OnlineQuizApplication`

#### Step 3 — Load Sample Data
Double-click **`setup-database.bat`**
- Creates the `online_quiz_db` database
- Loads 4 quizzes + 20 questions + 2 default users

#### Step 4 — Start the Frontend
Double-click **`start-frontend.bat`**
- Installs npm packages on first run
- App opens at **http://localhost:5173**

---

### Manual Run (command line alternative)

```bash
# Backend
cd online-quiz-backend
mvnw.cmd spring-boot:run

# Frontend (new terminal)
cd online-quiz-frontend
npm install
npm run dev
```

---

## Default Login Credentials

| Role  | Email             | Password  |
|-------|-------------------|-----------|
| Admin | admin@gmail.com   | admin123  |
| User  | user@gmail.com    | user123   |

---

## API Reference

### Auth (public)
| Method | URL                    | Description       |
|--------|------------------------|-------------------|
| POST   | /api/auth/register     | Register new user |
| POST   | /api/auth/login        | Login → JWT token |

### User
| Method | URL                          | Description              |
|--------|------------------------------|--------------------------|
| GET    | /api/quizzes                 | List all quizzes         |
| GET    | /api/quizzes/{id}            | Get quiz details         |
| GET    | /api/quizzes/{id}/questions  | Get questions for quiz   |
| POST   | /api/attempts/start/{quizId} | Start attempt            |
| POST   | /api/attempts/submit         | Submit answers → score   |
| GET    | /api/results/my-results      | My past results          |

### Admin (requires ADMIN role)
| Method | URL                        | Description         |
|--------|----------------------------|---------------------|
| POST   | /api/admin/quizzes         | Create quiz         |
| PUT    | /api/admin/quizzes/{id}    | Update quiz         |
| DELETE | /api/admin/quizzes/{id}    | Delete quiz         |
| POST   | /api/admin/questions       | Create question     |
| PUT    | /api/admin/questions/{id}  | Update question     |
| DELETE | /api/admin/questions/{id}  | Delete question     |
| GET    | /api/admin/results         | All user results    |
| GET    | /api/admin/users           | All registered users|

---

## Switching Databases

### PostgreSQL

1. Comment out the MySQL block in `application.properties` and uncomment the PostgreSQL block.
2. The PostgreSQL driver is already in `pom.xml` — no changes needed there.

### MongoDB

For MongoDB support, replace `spring-boot-starter-data-jpa` with `spring-boot-starter-data-mongodb` in `pom.xml` and convert entities to `@Document` classes. The service/controller layers remain unchanged.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| CORS error | Ensure backend runs on port 8080 and frontend on 5173/3000. Both are whitelisted in `CorsConfig.java` |
| Login fails | Make sure sample data was loaded correctly (BCrypt hashes must match) |
| 401 on API calls | JWT token may have expired — logout and login again |
| Tables not created | Check DB credentials in `application.properties` |
| Port conflict | Change `server.port` in properties or `port` in `vite.config.js` |
