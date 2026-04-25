# EMS - Employee Management System

A full-stack Employee Management System built with **React + Vite** (frontend) and **Node.js + Express + MongoDB** (backend), featuring JWT authentication and role-based access control for three user types: `admin`, `manager`, and `employee`.

---

## Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 19, Vite, Tailwind CSS, Axios     |
| Backend   | Node.js, Express.js                     |
| Database  | MongoDB, Mongoose                       |
| Auth      | JWT (jsonwebtoken), bcryptjs            |
| Routing   | React Router DOM v7                     |
| Toasts    | react-hot-toast                         |

---

## Project Structure

```
EMS/front/
├── backend/                        # Node.js + Express API
│   ├── middleware/
│   │   └── auth.js                 # JWT protect + role guard middleware
│   ├── models/
│   │   └── User.js                 # Mongoose User model
│   ├── routes/
│   │   ├── auth.js                 # /api/auth → register, login, me
│   │   └── dashboard.js            # /api/dashboard → role-gated endpoints
│   ├── .env                        # Environment variables
│   ├── package.json
│   └── server.js                   # Express app entry point
│
└── EMS_FRONT/                      # React + Vite frontend
    └── src/
        ├── api/
        │   └── axiosInstance.js    # Axios instance with interceptors
        ├── components/
        │   ├── LoginForm.jsx       # Shared login form for all roles
        │   └── ProtectedRoute.jsx  # Role-based route guard
        ├── context/
        │   └── AuthContext.jsx     # Auth state, login, register, logout
        ├── pages/
        │   ├── admin/
        │   │   └── AdminDashboard.jsx
        │   ├── manager/
        │   │   └── ManagerDashboard.jsx
        │   ├── employee/
        │   │   └── EmployeeDashboard.jsx
        │   ├── LoginLanding.jsx    # Portal selection page
        │   ├── Register.jsx        # Registration page
        │   ├── Unauthorized.jsx    # 403 page
        │   └── ...                 # Other EMS pages
        ├── App.jsx                 # Routes with React.lazy + Suspense
        └── main.jsx                # App entry with AuthProvider
```

---

## Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) running locally on port `27017`
- npm v9+

---

## Step 1 — Clone or navigate to the project

```bash
cd /home/krishu/EMS/front
```

---

## Step 2 — Backend Setup

### 2.1 Navigate to backend folder

```bash
cd backend
```

### 2.2 Install dependencies

```bash
npm install
```

This installs:
- `express` — HTTP server
- `mongoose` — MongoDB ODM
- `dotenv` — environment variable loader
- `bcryptjs` — password hashing
- `jsonwebtoken` — JWT signing and verification
- `cors` — cross-origin resource sharing

### 2.3 Configure environment variables

The `.env` file is already created at `backend/.env`. Update it with your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ems_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

| Variable       | Description                                      |
|----------------|--------------------------------------------------|
| `PORT`         | Port the Express server runs on                  |
| `MONGO_URI`    | MongoDB connection string                        |
| `JWT_SECRET`   | Secret key for signing JWT tokens (change this!) |
| `JWT_EXPIRES_IN` | Token expiry duration                          |
| `CLIENT_URL`   | Frontend URL allowed by CORS                     |

### 2.4 Start the backend server

```bash
# Development (auto-restarts on file change)
npm run dev

# Production
npm start
```

You should see:
```
MongoDB connected
Server running on port 5000
```

---

## Step 3 — Frontend Setup

### 3.1 Navigate to frontend folder

```bash
cd ../EMS_FRONT
```

### 3.2 Install dependencies

```bash
npm install
```

### 3.3 Configure environment variables

The `.env` file is at `EMS_FRONT/.env`:

```env
VITE_API_URL=/api
```

This tells Axios to use `/api` as the base URL, which Vite proxies to `http://localhost:5000`.

### 3.4 Vite proxy config

`vite.config.js` is already configured to proxy all `/api` requests to the backend:

```js
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true,
    },
  },
},
```

This means in development, `/api/auth/login` → `http://localhost:5000/api/auth/login` with no CORS issues.

### 3.5 Start the frontend

```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## Step 4 — Register Your First User

### Option A — Via the UI

1. Open `http://localhost:5173/register`
2. Fill in name, email, password
3. Select a role: `admin`, `manager`, or `employee`
4. Click **Register** — you'll be redirected to your role's dashboard

### Option B — Via API (curl)

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name": "John Admin", "email": "admin@test.com", "password": "123456", "role": "admin"}'
```

---

## Step 5 — Login

### Option A — Via the UI

1. Go to `http://localhost:5173/login`
2. Select your portal (Admin / Manager / Employee)
3. Enter your credentials and sign in

### Option B — Via API (curl)

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@test.com", "password": "123456"}'
```

Response:
```json
{
  "token": "<jwt_token>",
  "user": {
    "id": "...",
    "name": "John Admin",
    "email": "admin@test.com",
    "role": "admin"
  }
}
```

---

## Role-Based Access Control

Three roles with different access levels:

| Role       | Admin Dashboard | Manager Dashboard | Employee Dashboard |
|------------|:--------------:|:-----------------:|:-----------------:|
| `admin`    | ✅              | ✅                | ✅                |
| `manager`  | ❌              | ✅                | ✅                |
| `employee` | ❌              | ❌                | ✅                |

### Login portals by role

| Role       | Login URL              | Dashboard URL           |
|------------|------------------------|-------------------------|
| `admin`    | `/login/admin`         | `/admin/dashboard`      |
| `manager`  | `/login/manager`       | `/manager/dashboard`    |
| `employee` | `/login/employee`      | `/employee/dashboard`   |

Accessing a route without the required role redirects to `/unauthorized`.

---

## API Endpoints

### Auth — `/api/auth`

| Method | Endpoint             | Auth Required | Description          |
|--------|----------------------|:-------------:|----------------------|
| POST   | `/api/auth/register` | ❌            | Register a new user  |
| POST   | `/api/auth/login`    | ❌            | Login and get token  |
| GET    | `/api/auth/me`       | ✅            | Get current user     |

### Dashboard — `/api/dashboard`

| Method | Endpoint                | Roles Allowed              |
|--------|-------------------------|----------------------------|
| GET    | `/api/dashboard/admin`  | `admin`                    |
| GET    | `/api/dashboard/manager`| `admin`, `manager`         |
| GET    | `/api/dashboard/employee`| `admin`, `manager`, `employee` |

---

## Axios Instance

All API calls go through a centralized Axios instance at `src/api/axiosInstance.js`:

```js
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

- Automatically attaches JWT token to every request
- `401` response → clears token and redirects to `/login`
- `403` response → redirects to `/unauthorized`
- 10 second request timeout

**Usage:**
```js
import axiosInstance from '../api/axiosInstance';

const { data } = await axiosInstance.get('/dashboard/admin');
```

---

## React Lazy Loading

Every page is lazy loaded using `React.lazy()` and wrapped in `<Suspense>`:

```jsx
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard.jsx'));

<Suspense fallback={<Loader />}>
  <Routes>
    ...
  </Routes>
</Suspense>
```

This splits the bundle per page — only the code for the current page is loaded, improving initial load time.

---

## Health Check

Verify the backend is running:

```bash
curl http://localhost:5000/api/health
# { "status": "ok" }
```

---

## Common Issues

| Issue | Fix |
|-------|-----|
| `MongoDB connection error` | Make sure MongoDB is running: `sudo systemctl start mongod` |
| `next is not a function` | Upgrade mongoose and bcryptjs to latest: `npm install mongoose@latest bcryptjs@latest` |
| `CORS error` | Check `CLIENT_URL` in `.env` matches your frontend URL exactly |
| `401 on every request` | Token expired or missing — log out and log in again |
| `Port 5000 already in use` | Change `PORT` in `.env` or kill the process: `kill $(lsof -t -i:5000)` |

---

## Scripts

### Backend

```bash
npm run dev     # Start with auto-reload (node --watch)
npm start       # Start in production
```

### Frontend

```bash
npm run dev     # Start Vite dev server
npm run build   # Build for production
npm run preview # Preview production build
```
