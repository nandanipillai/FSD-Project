# EduManage - School Management System

A full-stack School Management System built with the MERN Stack (MongoDB, Express.js, React.js, Node.js).

## Features

### Admin
- Secure JWT-based login
- Dashboard with statistics and charts
- Full CRUD for Students (auto-creates login accounts)
- Full CRUD for Teachers
- Bulk Attendance Marking with date picker
- Results Management with grade auto-calculation

### Student
- Personal dashboard with attendance % and latest results
- Attendance history with monthly filter
- Subject-wise results with radar chart and grade visualization

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS        |
| Routing   | React Router DOM v6                 |
| Charts    | Recharts                            |
| HTTP      | Axios                               |
| Icons     | React Icons                         |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB, Mongoose                   |
| Auth      | JWT, bcryptjs                       |

## Project Structure

```
school-management-system/
├── client/                    # React frontend
│   ├── src/
│   │   ├── assets/images/     # Image URL references
│   │   ├── components/        # Reusable components
│   │   │   ├── Layout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── StatCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/           # React Context (Auth)
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── About.jsx
│   │   │   ├── admin/         # Admin pages
│   │   │   └── student/       # Student pages
│   │   └── services/api.js    # Axios API service
│   └── package.json
│
└── server/                    # Express backend
    ├── config/db.js           # MongoDB connection
    ├── controllers/           # Business logic
    ├── middleware/            # JWT auth middleware
    ├── models/                # Mongoose schemas
    ├── routes/                # Express routes
    ├── seed/seed.js           # Sample data seeder
    └── server.js              # Entry point
```

## Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally on port 27017)

### 1. Clone / Download the project

### 2. Setup Backend

```bash
cd server
npm install
```

Create `.env` file (already included, or copy from `.env.example`):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/school_management
JWT_SECRET=school_mgmt_jwt_secret_2024
```

Seed the database with sample data:
```bash
npm run seed
```

Start the server:
```bash
npm run dev
```

### 3. Setup Frontend

```bash
cd client
npm install
npm run dev
```

The app runs at: **http://localhost:5173**

## Demo Credentials

| Role    | Email                | Password    |
|---------|----------------------|-------------|
| Admin   | admin@school.com     | password123 |
| Student | student@school.com   | password123 |

## API Endpoints

### Auth
| Method | Endpoint        | Description      |
|--------|-----------------|------------------|
| POST   | /api/auth/login | Login user       |
| GET    | /api/auth/me    | Get current user |

### Students
| Method | Endpoint           | Description       |
|--------|--------------------|-------------------|
| GET    | /api/students      | Get all students  |
| POST   | /api/students      | Create student    |
| PUT    | /api/students/:id  | Update student    |
| DELETE | /api/students/:id  | Delete student    |

### Teachers
| Method | Endpoint           | Description       |
|--------|--------------------|-------------------|
| GET    | /api/teachers      | Get all teachers  |
| POST   | /api/teachers      | Create teacher    |
| PUT    | /api/teachers/:id  | Update teacher    |
| DELETE | /api/teachers/:id  | Delete teacher    |

### Attendance
| Method | Endpoint                        | Description               |
|--------|---------------------------------|---------------------------|
| GET    | /api/attendance                 | Get all records           |
| GET    | /api/attendance/student/:id     | Get student attendance    |
| POST   | /api/attendance                 | Mark attendance           |
| POST   | /api/attendance/bulk            | Bulk mark attendance      |
| DELETE | /api/attendance/:id             | Delete record             |

### Results
| Method | Endpoint                    | Description              |
|--------|-----------------------------|--------------------------|
| GET    | /api/results                | Get all results          |
| GET    | /api/results/student/:id    | Get student results      |
| POST   | /api/results                | Add result               |
| PUT    | /api/results/:id            | Update result            |
| DELETE | /api/results/:id            | Delete result            |

## Environment Variables

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/school_management
JWT_SECRET=your_jwt_secret_key
```

## Screenshots

- Login Page: Split layout with school image and demo buttons
- Admin Dashboard: Statistics cards, bar chart, pie chart, recent students table
- Student Management: Card-based CRUD with search and modal forms
- Teacher Management: Card grid layout with subject color badges
- Attendance: Tab-based bulk marking and records view
- Results: Sortable table with marks progress bars and grade badges
- Student Dashboard: Radial attendance chart and bar chart
- About Page: Hero banner, stats, facilities, and leadership team

---

Built as a Final Year Project demonstrating MERN Stack development.
