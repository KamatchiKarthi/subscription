# 💳 Subscription Dashboard — Full Stack SaaS App

> A production-ready, full-stack subscription management system with JWT authentication, role-based access control, dark/light mode, and a glassmorphism SaaS UI — built with the MERN stack.

🔗 **Live Demo:** [subscription-omega-dun.vercel.app](https://subscription-omega-dun.vercel.app)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [API Reference](#api-reference)
- [Authentication Flow](#authentication-flow)
- [Role-Based Access](#role-based-access)
- [Dark Mode](#dark-mode)
- [Security](#security)
- [Demo Credentials](#demo-credentials)
- [Future Improvements](#future-improvements)

---

## Overview

**Subscription Dashboard** is a full-stack SaaS application that lets users browse, subscribe to, and manage subscription plans — with a dedicated admin panel for overseeing all active subscriptions. It features a silent JWT refresh token flow, Redux-powered global state (including dark/light theme), animated transitions with Framer Motion, and a polished glassmorphism UI built on Tailwind CSS. The monorepo houses both the `client/` and `server/` in a single repository.

---

## 🛠 Tech Stack

### Frontend (`client/`)

| Category | Technology |
|---|---|
| **Framework** | React (Vite) |
| **State Management** | Redux Toolkit |
| **Routing** | React Router v6 |
| **HTTP Client** | Axios (with interceptors) |
| **Styling** | Tailwind CSS |
| **Animations** | Framer Motion |
| **Icons** | React Icons |
| **Language** | JavaScript (ES Modules) |
| **Deployment** | Vercel |

### Backend (`server/`)

| Category | Technology |
|---|---|
| **Runtime** | Node.js |
| **Framework** | Express.js |
| **Database** | MongoDB + Mongoose |
| **Auth** | JWT — Access Token + Refresh Token |
| **Validation** | Joi |
| **Password Hashing** | bcrypt |
| **CORS** | cors |
| **Error Handling** | async-handler |
| **Language** | JavaScript (CommonJS) |

---

## ✨ Features

### 🔐 Authentication
- User registration and login
- JWT access token + refresh token flow
- Silent token refresh via Axios interceptor
- Auto-logout on refresh token failure
- Role-based route protection (Admin / User)

### 💳 Subscription System
- Browse all available subscription plans
- Subscribe to a chosen plan
- View active subscription details
- Auto-expiry of old subscriptions
- Admin dashboard to view all user subscriptions

### 🎨 UI / UX
- Fully responsive across all screen sizes
- Glassmorphism design aesthetic
- Dark / Light theme toggle powered by Redux
- Animated page transitions with Framer Motion
- Protected routes for authenticated users and admins
- Professional SaaS dashboard layout

---

## 📁 Project Structure

```
subscription/
├── client/                        # React + Vite frontend
│   └── src/
│       ├── components/            # Reusable UI components
│       ├── pages/                 # Route-level pages
│       ├── redux/                 # Redux Toolkit slices & store
│       ├── utils/                 # Axios instance, helpers
│       ├── App.jsx
│       └── main.jsx
│
├── server/                        # Node.js + Express backend
│   ├── models/                    # Mongoose schemas (User, Plan, Subscription)
│   ├── routes/                    # Express route files
│   ├── middleware/                # JWT auth, role-check middleware
│   ├── validation/                # Joi request validators
│   ├── utils/                     # Token generation helpers
│   └── server.js                  # App entry point
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+
- **npm** v9+
- **MongoDB** — local instance or [MongoDB Atlas](https://www.mongodb.com/atlas)

---

### 1. Clone the Repository

```bash
git clone https://github.com/KamatchiKarthi/subscription.git
cd subscription
```

---

### 2. Setup the Backend

```bash
cd server
npm install
```

Create a `.env` file inside `server/` (see [Environment Variables](#environment-variables)):

```bash
npm run dev
```

The API starts at `http://localhost:5000`.

To seed sample subscription plans into the database:

```bash
npm run seed
```

This seeds 3–4 realistic subscription plans ready to use.

---

### 3. Setup the Frontend

Open a new terminal:

```bash
cd client
npm install
```

Create a `.env` file inside `client/` (see [Environment Variables](#environment-variables)):

```bash
npm run dev
```

The frontend starts at `http://localhost:5173`.

---

## 🔐 Environment Variables

### Backend — `server/.env`

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
```

| Variable | Description |
|---|---|
| `PORT` | Port the Express server listens on |
| `MONGO_URI` | MongoDB connection string (local or Atlas) |
| `ACCESS_TOKEN_SECRET` | Secret for signing JWT access tokens |
| `REFRESH_TOKEN_SECRET` | Secret for signing JWT refresh tokens |

### Frontend — `client/.env`

```env
VITE_BACKEND_URL=http://localhost:5000
```

| Variable | Description |
|---|---|
| `VITE_BACKEND_URL` | Base URL of the backend API |

> ⚠️ Never commit `.env` files. Both are listed in `.gitignore`.

---

## 📜 Available Scripts

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Start with nodemon (auto-reload on changes) |
| `npm start` | Start the server with Node.js |
| `npm run seed` | Seed the database with sample subscription plans |

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across all source files |

---

## 📡 API Reference

**Base URL (Local):** `http://localhost:5000`

### Auth & User

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/users/register` | Register a new user | Public |
| `POST` | `/api/users/login` | Login and receive tokens | Public |
| `POST` | `/api/users/refresh` | Refresh access token | Public |
| `GET` | `/api/users/profile` | Get current user profile | Authenticated |

### Plans & Subscriptions

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/plans` | Get all available plans | Public |
| `POST` | `/api/subscribe/:planId` | Subscribe to a plan | Authenticated |
| `GET` | `/api/my-subscription` | Get current user's subscription | Authenticated |
| `GET` | `/api/admin/subscriptions` | View all subscriptions | Admin only |

> Protected routes require an `Authorization: Bearer <accessToken>` header.

---

## 🔄 Authentication Flow

```
User Login
    │
    ▼
Server issues accessToken + refreshToken
    │
    ▼
Access token expires (short-lived)
    │
    ▼
Axios interceptor catches 401 error
    │
    ▼
POST /api/users/refresh → new accessToken issued
    │
    ▼
Original request retries automatically
    │
    ▼
If refresh also fails → user is auto-logged out
```

---

## 🛡 Role-Based Access

| Route | Access Level |
|---|---|
| `/dashboard` | Authenticated users |
| `/admin/subscriptions` | Admin only |

Routes are protected at both the frontend (React Router guards) and backend (JWT + role middleware) levels.

---

## 🌙 Dark Mode

- Theme state is managed via **Redux Toolkit**
- Persisted to `localStorage` across sessions
- Applies a `dark` class to the root `<html>` element
- Fully responsive across all pages and components

---

## 🔒 Security

- Passwords hashed with **bcrypt** before storage
- JWT verification on every protected request
- Role-based authorization middleware
- Input validation on all endpoints using **Joi**
- CORS configured for allowed origins only
- Token expiration and silent refresh handled client-side

### Production Recommendations

- Serve over **HTTPS**
- Store refresh tokens in **httpOnly cookies** instead of `localStorage`
- Enable the **Secure** cookie flag in production
- Configure environment-based **CORS** allow-list
- Implement **rate limiting** on auth endpoints
- Add **Helmet** for HTTP security headers

---

## 🧪 Demo Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@example.com | admin123 |
| User | user@example.com | user123 |

---

## 🔮 Future Improvements

- Stripe payment integration for real billing
- Subscription upgrade and downgrade flows
- Email verification on registration
- Password reset via email
- Analytics dashboard for admin
- Docker containerisation
- CI/CD pipeline setup

---
