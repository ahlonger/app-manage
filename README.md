# TaskFlow - Personal Task Management App

TaskFlow is a complete, production-ready Full-Stack Personal Task Management Application. It is designed with Clean Architecture principles, making it a perfect showcase project for a Fresher/Intern Full Stack Developer. 

The project is split into a **Node.js/Express Backend** with Prisma ORM and a **Flutter Frontend**.

##  Features

- **Authentication:** JWT-based login, registration, and automatic token refresh.
- **Task Management:** Create, Read, Update, and Delete (CRUD) tasks.
- **Filtering & Search:** Search tasks by title/description, filter by status (TODO, IN_PROGRESS, COMPLETED) or priority (LOW, MEDIUM, HIGH).
- **Profile Management:** View and update user profile information.
- **Responsive UI:** Built with Flutter and Material Design 3, including pull-to-refresh, empty states, and loading indicators.

---

##  Technology Stack

### Backend (`backend_node/`)
- **Node.js & Express.js:** REST API framework following MVC architecture.
- **MySQL:** Relational database.
- **Prisma ORM:** Database modeling and migrations.
- **Security:** `bcryptjs` for password hashing, `jsonwebtoken` for access/refresh tokens.
- **Validation:** `express-validator` for strict input checking.

### Frontend (`frontend_flutter/`)
- **Flutter 3.x & Dart:** Cross-platform mobile framework.
- **State Management:** `provider` pattern.
- **Networking:** `dio` with interceptors for token management.
- **Routing:** `go_router` for declarative routing and auth guards.
- **Storage:** `shared_preferences` for JWT persistence.

---

##  Architecture & ERD

### Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    USER ||--o{ TASK : has
    USER {
        Int id PK
        String name
        String email UK
        String password
        String avatar
        DateTime createdAt
        DateTime updatedAt
    }
    TASK {
        Int id PK
        String title
        String description
        String status "TODO, IN_PROGRESS, COMPLETED"
        DateTime deadline
        String priority "LOW, MEDIUM, HIGH"
        Int userId FK
        DateTime createdAt
        DateTime updatedAt
    }
```

---

##  API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get tokens |
| POST | `/api/auth/refresh-token`| Refresh JWT token |
| POST | `/api/auth/logout` | Logout (client-side clear) |

### User Profile (Requires Auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user/profile` | Get current user profile |
| PUT | `/api/user/profile` | Update user profile |

### Tasks (Requires Auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Get all tasks (supports `page`, `limit`, `search`, `status`, `priority`) |
| GET | `/api/tasks/:id` | Get task by ID |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH| `/api/tasks/:id/status`| Update task status only |
| DELETE| `/api/tasks/:id` | Delete a task |

---

## ⚙️ Setup Instructions

### 1. Database & Backend Setup

1. **Prerequisites:** Ensure you have Node.js (v18+) and a MySQL server running locally.
2. **Navigate to Backend:**
   ```bash
   cd backend_node
   ```
3. **Install Dependencies:**
   ```bash
   npm install
   ```
4. **Configure Environment:**
   Open the `backend_node/.env` file and update the `DATABASE_URL` with your local MySQL credentials:
   ```env
   DATABASE_URL="mysql://root:password@localhost:3306/taskflow"
   ```
5. **Run Migrations & Seed Data:**
   ```bash
   npx prisma migrate dev --name init
   npm run seed
   ```
6. **Start the Server:**
   ```bash
   npm run dev
   ```
   *The server will start on `http://localhost:3000`.*

### 2. Frontend Flutter Setup

1. **Prerequisites:** Ensure you have the Flutter SDK (3.x) installed.
2. **Navigate to Frontend:**
   ```bash
   cd frontend_flutter
   ```
3. **Install Dependencies:**
   ```bash
   flutter pub get
   ```
4. **Configure API URL (Optional):**
   If you are running on an Android Emulator, change the `baseUrl` in `lib/api/api_client.dart` from `http://localhost:3000/api` to `http://10.0.2.2:3000/api`.
5. **Run the App:**
   ```bash
   flutter run
   ```

---

##  Test Accounts

A default test user is created when you run the database seed script:

- **Email:** `test@example.com`
- **Password:** `Test@123`
---

##  Screenshots

*(Replace these placeholders with actual screenshots of your running app)*

| Login Screen | Home (Task List) | Create Task | Profile |
|--------------|------------------|-------------|---------|
| ![Login](#) | ![Home](#) | ![Create Task](#) | ![Profile](#) |
