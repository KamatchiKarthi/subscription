🚀 Subscription Dashboard — Full Stack SaaS App
A full-stack subscription management system built with:
Backend: Node.js, Express, MongoDB, JWT (Access + Refresh Tokens)
Frontend: React, Redux Toolkit, Tailwind CSS, Framer Motion
Authentication: Secure JWT with refresh token flow + silent re-auth
Role-based Access: Admin & User
Dark/Light Mode: Redux-powered theme system
📦 Tech Stack
Backend
Node.js
Express.js
MongoDB + Mongoose
JWT (Access & Refresh Tokens)
Joi Validation
CORS
Async Handler
Frontend
React (Vite)
Redux Toolkit
React Router v6
Axios (with interceptors)
Tailwind CSS
Framer Motion
React Icons
✨ Features
🔐 Authentication
User Registration
Login
JWT Access Token
Refresh Token Flow
Silent token refresh (Axios interceptor)
Auto logout on refresh failure
Role-based route protection
💳 Subscription System
View available plans
Subscribe to plan
View active subscription
Auto-expire old subscriptions
Admin dashboard (view all subscriptions)
🎨 UI/UX
Fully responsive
Glassmorphism design
Dark / Light theme toggle (Redux-based)
Animated transitions
Protected routes
Professional SaaS layout
🗂 Project Structure


backend/
 ├── models/
 ├── routes/
 ├── middleware/
 ├── validation/
 ├── utils/
 ├── server.js

frontend/
 ├── src/
 │   ├── components/
 │   ├── pages/
 │   ├── redux/
 │   ├── utils/
 │   ├── App.jsx
 │   └── main.jsx
⚙️ Backend Setup
1️⃣ Install Dependencies
Bash

cd backend
npm install
2️⃣ Environment Variables
Create .env:


PORT=5000
MONGO_URI=your_mongodb_connection
ACCESS_TOKEN_SECRET=your_access_secret
REFRESH_TOKEN_SECRET=your_refresh_secret
3️⃣ Run Server
Bash

npm run dev
🌱 Seed Sample Plans
Bash

npm run seed
Seeds 3–4 realistic subscription plans.
🖥 Frontend Setup
1️⃣ Install Dependencies
Bash

cd frontend
npm install
2️⃣ Environment Variable
Create .env:


VITE_BACKEND_URL=http://localhost:5000
3️⃣ Run App
Bash

npm run dev
🔄 Refresh Token Flow
User logs in → receives:
accessToken
refreshToken
Access token expires
Axios interceptor calls:


POST /api/users/refresh
New access token is issued
Request retries automatically
If refresh fails → user auto-logout
🔐 Protected Routes
Route
Access
/dashboard
Authenticated user
/admin/subscriptions
Admin only
Protected using:
Copy code

<ProtectedRoute />
🌙 Dark Mode
Redux-managed theme state
Persisted in localStorage
Applies dark class to <html>
Fully responsive across app
📡 API Endpoints
Auth


POST   /api/users/register
POST   /api/users/login
POST   /api/users/refresh
GET    /api/users/profile
Plans & Subscription


GET    /api/plans
POST   /api/subscribe/:planId
GET    /api/my-subscription
GET    /api/admin/subscriptions
🔒 Security
Password hashing (bcrypt)
JWT verification middleware
Role-based authorization
Input validation (Joi)
CORS configuration
Token expiration handling
📸 Demo Credentials
Admin:


admin@example.com
admin123
User:


user@example.com
user123
🚀 Production Recommendations
Use HTTPS
Store refresh token in httpOnly cookie
Enable secure cookie flag
Use environment-based CORS config
Implement rate limiting
Add Helmet for security headers
📌 Future Improvements
Stripe payment integration
Subscription upgrade/downgrade
Email verification
Password reset flow
Analytics dashboard
Docker deployment
CI/CD pipeline
👨‍💻 Author
Full Stack Developer — MERN Stack
Built with performance, scalability, and clean architecture in mind.
⭐ If You Like This Project
Give it a ⭐ on GitHub and fork it
