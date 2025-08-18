TalentTracker — MERN Stack ATS (Job Application Tracker + Analytics Dashboard) 💼📊

A modern mini Applicant Tracking System (ATS) that enables recruiters to track job applications on an intuitive Kanban board 🗂️, analyze recruitment pipeline health with interactive charts 📈, and persist everything to a robust database 🗄️.

Built with React + TailwindCSS 🎨 on the frontend, Node.js + Express ⚡ on the backend, and MongoDB Atlas ☁️ for seamless data management.


---

📑 Table of Contents

✨ Features

🏗️ Architecture Overview

⚙️ Tech Stack

🗄️ Database Schema

📱 Screens / UX

🔌 API Design

💻 Setup (Local)

🔑 Environment Variables

📜 Scripts

📚 Libraries Used

🔒 Authentication & Security

📂 Project Structure

🛣️ Roadmap / Bonus

🎥 Demo Video

📄 License



---

✨ Features

1) Job Application Tracker (Kanban) 🗂️

Columns: Applied → Interview → Offer → Rejected

Drag & Drop ↔️ between stages with smooth animations

Create applications via modal form 📝

Filter & Search 🔍 by role, status, experience level, and candidate name

Dark/Light Mode 🌙☀️ toggle

Real-time Updates ⚡ with optimistic UI

Persists to MongoDB Atlas ☁️


2) Analytics Dashboard 📊

Interactive charts:

Applications per stage 🍰📊

Applications per role 👔

Experience distribution 🎓

Timeline trends ⏳


KPI Cards 🎯

Responsive design 📱💻


3) Authentication & User Management 🔐

JWT-based authentication 🔑

User registration 👤

Role-based access 🛡️

Password hashing 🔒

Session management ⏱️


4) Extra Features 🌟

Resume file upload 📎

Email validation 📧

Responsive design 📱

Toast notifications 🔔

Form validation ✅



---

🏗️ Architecture Overview

Frontend (React + Zustand + TailwindCSS) 🎨⚛️
Backend (Node.js + Express + MongoDB) ⚡🗄️
Database (MongoDB Atlas) ☁️

Data Flow: UI Actions 🎨 → Zustand Store 🗂️ → Axios API Calls 🔌 → Express Routes 🚦 → MongoDB Ops 🗄️ → Real-time UI Updates ⚡


---

⚙️ Tech Stack

Frontend: React ⚛️, Zustand 🗂️, TailwindCSS 🎨, Axios 🌐

Backend: Node.js ⚡, Express 🚀, Mongoose 📦, JWT 🔑

Database: MongoDB Atlas ☁️

Icons: Lucide React 🎨

Charts: Recharts 📊

State Management: Zustand 🧩



---

🗄️ Database Schema

📌 User Model 👤
📌 Application Model 📝
📌 Indexes for performance ⚡
📌 Analytics pipelines 📈

(ER Diagram included 📐)


---

📱 Screens / UX

HomePage 🏠

Kanban Board 🗂️ (Drag & Drop)

Analytics Dashboard 📊

Filter Bar 🔍

Application Modal 📝

Auth Pages 🔐

Dark/Light Mode 🌙☀️



---

🔌 API Design

Auth Routes 🔑

Application CRUD 📝

Analytics Reports 📊

File Uploads 📎



---

💻 Setup (Local)

1️⃣ Clone repo 📥
2️⃣ Setup backend ⚙️
3️⃣ Setup frontend 🎨
4️⃣ Connect DB 🗄️
5️⃣ Run servers 🚀


---

🔑 Environment Variables

Backend: PORT, MONGODB_URI, JWT_SECRET 🔐

Frontend: REACT_APP_API_URL 🌐



---

📜 Scripts

npm run dev 🚀 → Run backend & frontend concurrently

npm run build 🏗️ → Build frontend

npm test 🧪 → Run tests



---

📚 Libraries Used

✅ Frontend: React, TailwindCSS, Zustand, Recharts
✅ Backend: Express, Mongoose, JWT, Bcrypt


---

🔒 Authentication & Security

JWT-based sessions 🔑

Bcrypt password hashing 🔒

Helmet + CORS 🛡️

Validation middleware ✅

Rate limiting (optional) ⏱️



---

📂 Project Structure

frontend/ 🎨 (React + Tailwind + Zustand)
backend/ ⚡ (Express + MongoDB + JWT)

---

🎥 Demo Video

👉 Watch Full Demo 🎬
👉 Live Demo 🌐

🔑 Demo Credentials:

Email: demo@talenttracker.com

Password: demo123
