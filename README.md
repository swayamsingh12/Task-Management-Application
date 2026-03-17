🚀 Task Management System (Full-Stack)
A modern full-stack Task Management Application built with a clean architecture, secure authentication, and a responsive UI.
This project demonstrates real-world backend + frontend integration, including JWT authentication, scalable structure, and production-style coding practices.



--------------------📌 Tech Stack----------------------
🖥️ Backend
Node.js
Express.js
TypeScript
Prisma ORM
SQLite (can be swapped with PostgreSQL)
JWT (Access + Refresh Tokens)
bcrypt (password hashing)

🌐 Frontend
Next.js (App Router)
TypeScript
TailwindCSS
Axios

✨ Features
🔐 Authentication
User Registration
User Login
Secure Logout
Access Token (short-lived)
Refresh Token (long-lived)
Automatic token refresh
Password hashing with bcrypt

📝 Task Management
Create Task
View All Tasks
View Single Task
Update Task
Delete Task
Toggle Task Status (Complete / Incomplete)

🔍 Advanced Features
Pagination
Search by title
Filter by status
Duplicate task title validation (per user)
User-specific data isolation (multi-user safe)



------------------------🧠 Architecture Overview------------------------


This project follows a clean and modular architecture:
Frontend (Next.js)
       ↓
Backend API (Express + TypeScript)
       ↓
Database (Prisma ORM + SQLite)

TASK-ASSIGNMENT/
│
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   └── task.controller.ts
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   └── task.routes.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   └── errorHandler.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── prisma.ts
│   │   │   ├── jwt.ts
│   │   │   ├── hash.ts
│   │   │   └── asyncHandler.ts
│   │   │
│   │   ├── validators/
│   │   │   ├── auth.validator.ts
│   │   │   └── task.validator.ts
│   │   │
│   │   ├── types/
│   │   │   └── index.ts
│   │   │
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── app/
│   │   ├── login/
│   │   ├── register/
│   │   ├── dashboard/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── task/
│   │   └── common/
│   │
│   ├── hooks/
│   ├── services/
│   ├── lib/
│   ├── types/
│   ├── constants/
│   ├── styles/
│   ├── public/
│   │
│   ├── .env.local
│   ├── package.json
│   └── tsconfig.json
│
├── node_modules/
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md


-----------------------🔑 Authentication Flow--------------------------
User logs in via frontend.
Backend returns:
accessToken
refreshToken
Tokens are stored in localStorage.

Axios interceptor attaches:
 Authorization: Bearer <accessToken>
If access token expires:
/auth/refresh is called
New access token is generated
Original request is retried



----------------------------------🔄 Task Flow---------------------------
Dashboard loads tasks using:
pagination
filtering
search

Creating a task:
POST /tasks
Duplicate title check per user

Updating:
PATCH /tasks/:id
Toggling:
PATCH /tasks/:id/toggle


Deleting:
DELETE /tasks/:id



---------------------------🌐 API Endpoints-------------------------


🔐 Auth
POST /auth/register
POST /auth/login
POST /auth/refresh
POST /auth/logout


📌 Tasks (Protected)
GET    /tasks
POST   /tasks
GET    /tasks/:id
PATCH  /tasks/:id
DELETE /tasks/:id
PATCH  /tasks/:id/toggle

-----------------------------⚙️ Setup Instructions----------------------------

1️⃣ Backend Setup
From root directory:
npm install
Run Prisma:
npx prisma generate
npx prisma migrate dev
Start server:
npm run dev
Backend runs at:
http://localhost:3000



2️⃣ Frontend Setup
cd frontend
npm install
npm run dev -- -p 3001
Frontend runs at:
http://localhost:3001


------------------------🔑 Environment Variables------------------------------
Create:-- Backend .env


DATABASE_URL="file:./dev.db"
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

Frontend .env.local-----

NEXT_PUBLIC_API_URL=http://localhost:3000



🧪 Testing Guide
Register a new user
Login and verify tokens
Create tasks
Try duplicate task title (should fail)
Test search + filter
Toggle task status
Delete task
Verify protected routes



------------------------🎯 Key Highlights----------------------------

✔ Clean architecture (controller-service pattern)
 ✔ Secure JWT authentication (access + refresh flow)
 ✔ Fully typed with TypeScript
 ✔ Prisma ORM for database management
 ✔ Responsive UI with TailwindCSS
 ✔ Real-world API handling with Axios interceptors



-------------------------📌 Future Improvements------------------------------

Store refresh tokens in database (for full security)
Add role-based access control
Add unit & integration tests
Improve UI animations
Add dark mode 🌙



-----------------------------🙌 Final Note-----------------------------------
This project is designed to demonstrate:
Full-stack development skills
Backend architecture understanding
Authentication & security concepts
Clean, maintainable code



