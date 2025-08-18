# 🎯 TalentTracker — MERN Stack ATS (Job Application Tracker + Analytics Dashboard)

A modern mini Applicant Tracking System (ATS) that enables recruiters to track job applications on an intuitive Kanban board 📋, analyze recruitment pipeline health with interactive charts 📊, and persist everything to a robust database. Built with **React + TailwindCSS** on the frontend, **Node.js + Express** on the backend, and **MongoDB Atlas** for seamless data management.

---

## 📋 Table of Contents

✨ Features  
🏗️ Architecture Overview  
🚀 Tech Stack  
💾 Database Schema  
🖥️ Screens / UX  
⚡ API Design  
🛠️ Setup (Local)  
🔐 Environment Variables  
📜 Scripts  
📚 Libraries Used  
🔒 Authentication & Security  
📁 Project Structure  
🗺️ Roadmap / Bonus  
🎬 Demo Video  
📄 License  

---

## ✨ Features

### 1) 📝 Job Application Tracker (Kanban)

- **Columns**: Applied → Interview → Offer → Rejected
- **🔄 Drag & Drop** between stages with smooth animations
- **➕ Create applications** via modal form (candidate name, role, YOE, resume link)
- **🔍 Filter & Search** by role, status, experience level, and candidate name
- **🌙 Dark/Light Mode** toggle for better user experience
- **⚡ Real-time Updates** with optimistic UI
- **💾 Persists to MongoDB Atlas** with proper indexing

### 2) 📊 Analytics Dashboard

**Interactive charts for:**
- 📈 Applications per stage (bar/pie charts)
- 💼 Applications per role (horizontal bar)
- 🎯 Experience distribution (histogram)
- ⏰ Timeline trends (line chart)

**✨ KPI Cards** with key metrics  
**🔄 Real-time refresh** based on database changes  
**📱 Responsive design** for all screen sizes  

### 3) 🔐 Authentication & User Management

- **🔑 JWT-based authentication** with secure token handling
- **👤 User registration** with company and role information
- **🛡️ Protected routes** and role-based access
- **🔒 Password hashing** with bcrypt
- **📱 Session management** with automatic token refresh

### 4) 🎨 Additional Features

- **📎 Resume file upload** with validation and storage
- **✉️ Email validation** and formatting
- **📱 Responsive design** optimized for mobile and desktop
- **🔔 Toast notifications** for user feedback
- **⏳ Loading states** and error handling
- **✅ Form validation** with comprehensive error messages

---

## 🏗️ Architecture Overview

```
🌐 Frontend (React + Zustand + TailwindCSS)  
  ├── 🏠 HomePage (Main Dashboard)  
  ├── 📋 KanbanBoard (Drag & Drop Interface)  
  ├── 📊 AnalyticsDashboard (Charts & KPIs)  
  ├── ➕ ApplicationModal (Create/Edit Forms)  
  ├── 🔍 FilterBar (Search & Filter UI)  
  ├── 🔐 Auth Pages (Login/Signup)  
  └── 🏪 Global Stores (Zustand)  
      ├── applicationStore  
      └── authStore  
  
⚙️ Backend (Node.js + Express + MongoDB)  
  ├── 🛣️ Routes  
  │   ├── /api/auth         (login, signup, profile)  
  │   ├── /api/applications (CRUD + bulk updates)  
  │   └── /api/analytics    (aggregation queries)  
  ├── 🎮 Controllers  
  ├── 📊 Models (Mongoose ODM)  
  │   ├── User.js  
  │   └── Application.js  
  ├── 🛡️ Middleware (Auth, CORS, Validation)  
  └── 📁 File Upload (Multer + Storage)  
  
💾 Database (MongoDB Atlas)  
  ├── 👥 Users Collection  
  ├── 📝 Applications Collection  
  └── 🔍 Indexes (Performance Optimization)
```

**🔄 Data Flow:** UI Actions → Zustand Store → Axios API Calls → Express Routes → MongoDB Operations → Real-time UI Updates

---

## 🚀 Tech Stack

**🌐 Frontend:** React 18, Zustand, TailwindCSS, Axios, Lucide React, React Beautiful DnD

**⚙️ Backend:** Node.js, Express.js, Mongoose ODM, JWT, Bcrypt, Multer

**💾 Database:** MongoDB Atlas with proper indexing

**🎨 Styling:** TailwindCSS with custom gradients and animations

**🔥 Icons:** Lucide React for consistent iconography

**🏪 State Management:** Zustand for lightweight global state

**🚀 Build/Deploy:** Vercel/Netlify (frontend), Railway/Render (backend)

---

## 💾 Database Schema

### 📊 MongoDB Collections — Mongoose Models

#### 👤 User Model

```javascript
{  
  _id: ObjectId,  
  firstName: string,         // ✅ Required, trimmed  
  lastName: string,          // ✅ Required, trimmed  
  email: string,            // ✅ Required, unique, lowercase, validated  
  phone: string,            // 📞 Optional contact number  
  company: string,          // ✅ Required, user's organization  
  role: string,             // ✅ Required, user's position  
  password: string,         // ✅ Required, min 6 chars, hashed with bcrypt  
  createdAt: Date,          // ⏰ Auto-generated timestamp  
  updatedAt: Date           // ⏰ Auto-updated timestamp  
}
```

#### 📝 Application Model

```javascript
{  
  _id: ObjectId,  
  candidateName: string,     // ✅ Required, min 2 chars, trimmed  
  role: string,             // ✅ Required, position applied for  
  yearsOfExperience: number, // ✅ Required, range 0-50  
  resumeLink: string,       // ✅ Required, validated URL format  
  resumeFile: {             // 📎 Optional file upload object  
    filename: string,  
    originalName: string,  
    size: number,  
    uploadDate: Date  
  },  
  status: string,           // 📋 Enum: 'Applied', 'Interview', 'Offer', 'Rejected'  
  email: string,            // ✉️ Optional, validated email format  
  createdBy: ObjectId,      // 👤 Reference to User who created this application  
  createdAt: Date,          // ⏰ Auto-generated timestamp  
  updatedAt: Date           // ⏰ Auto-updated timestamp  
}
```

### 🚀 Database Indexes for Performance:

```javascript
// 👤 User indexes  
db.users.createIndex({ "email": 1 }, { unique: true })  
  
// 📝 Application indexes  
db.applications.createIndex({ "createdBy": 1, "status": 1 })  
db.applications.createIndex({ "role": 1 })  
db.applications.createIndex({   
  "candidateName": "text",   
  "role": "text",   
  "email": "text"   
})
```

### 📊 Analytics Aggregation Pipelines:

- **📈 Stage counts:** $group by status field
- **💼 Role distribution:** $group by role field  
- **🎯 Experience stats:** $group with $avg, $min, $max operations
- **⏰ Timeline data:** $group by date ranges with $dateToString

### 📊 Mermaid ER Diagram:

```mermaid
erDiagram  
  USER ||--o{ APPLICATION : creates  
  USER {  
    ObjectId _id  
    string firstName  
    string lastName  
    string email  
    string phone  
    string company  
    string role  
    string password  
    Date createdAt  
    Date updatedAt  
  }  
  APPLICATION {  
    ObjectId _id  
    string candidateName  
    string role  
    number yearsOfExperience  
    string resumeLink  
    object resumeFile  
    string status  
    string email  
    ObjectId createdBy  
    Date createdAt  
    Date updatedAt  
  }
```

---

## 🖥️ Screens / UX

**🏠 HomePage:** Modern header with gradient brand logo, tab switcher (Kanban/Analytics), dark/light mode toggle, add application CTA

**📋 Kanban Board:** Four responsive columns with drag-and-drop, beautiful card designs, smooth animations

**📊 Analytics Dashboard:** Interactive charts with Recharts, KPI cards, responsive grid layout

**🔍 Filter Bar:** Advanced search with role filter, experience range, status filter, and text search

**➕ Application Modal:** Comprehensive form with validation, file upload, and error handling

**🔐 Auth Pages:** Clean login/signup with form validation and loading states

**🎨 Theme System:** Seamless dark/light mode with custom gradients and glassmorphism effects

---

## ⚡ API Design

### 🔐 Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| **POST** | `/api/auth/register` | 👤 Create new user account |
| **POST** | `/api/auth/login` | 🔑 Authenticate user, return JWT |
| **GET** | `/api/auth/me` | 👤 Get current user profile (protected) |
| **POST** | `/api/auth/logout` | 🚪 Invalidate user session |

### 📝 Application Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/api/applications` | 📋 List applications with filters |
| **POST** | `/api/applications` | ➕ Create new application |
| **PUT** | `/api/applications/:id` | ✏️ Update existing application |
| **DELETE** | `/api/applications/:id` | 🗑️ Remove application |
| **PATCH** | `/api/applications/:id/status` | 🔄 Update application status (drag & drop) |
| **GET** | `/api/applications/:id` | 🔍 Get single application details |

### 📊 Analytics & Reporting

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/api/analytics/dashboard` | 📊 Complete dashboard data |
| **GET** | `/api/analytics/stage-distribution` | 📈 Applications per status |
| **GET** | `/api/analytics/role-distribution` | 💼 Applications per role |
| **GET** | `/api/analytics/experience-stats` | 🎯 Experience level analytics |
| **GET** | `/api/analytics/timeline` | ⏰ Application trends over time |

### 📁 File Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| **POST** | `/api/upload/resume` | 📎 Upload resume file (multipart/form-data) |
| **GET** | `/api/files/:filename` | 📄 Serve uploaded files |

> **🔒 All application and analytics endpoints require Authorization: Bearer <JWT_TOKEN> header.**

---

## 🛠️ Setup (Local)

### 📋 Prerequisites

- **⚡ Node.js 18+** and npm/yarn
- **💾 MongoDB Atlas** account or local MongoDB instance
- **📦 Git** for version control

### 1) 📥 Clone Repository

```bash
git clone https://github.com/<your-username>/talent-tracker.git  
cd talent-tracker
```

### 2) ⚙️ Backend Setup

```bash
cd backend  
npm install  
  
# 🔧 Create environment file  
touch .env  
# Add your environment variables (see Environment Variables section)
```

### 3) 🌐 Frontend Setup

```bash
cd frontend  
npm install  
  
# 🔧 Create environment file  
touch .env.local  
# Add your environment variables
```

### 4) 💾 Database Setup

- ✅ Create MongoDB Atlas cluster
- 🔗 Get connection string
- ➕ Add to backend .env file

### 5) 🚀 Start Development Servers

**⚙️ Backend (Terminal 1):**

```bash
cd backend  
npm run dev  
# 🌐 Server starts on http://localhost:5000
```

**🌐 Frontend (Terminal 2):**

```bash
cd frontend  
npm start  
# 🖥️ App opens on http://localhost:3000
```

**🎉 Open your browser to:** http://localhost:3000

---

## 🔐 Environment Variables

### ⚙️ Backend (.env)

```bash
# 🌐 Server Configuration  
NODE_ENV=development  
PORT=5000  
  
# 💾 Database  
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/talent-tracker?retryWrites=true&w=majority  
  
# 🔑 JWT Configuration  
JWT_SECRET=your-super-secret-jwt-key-make-it-very-long-and-random  
JWT_EXPIRE=7d  
  
# 🌐 CORS & Client  
CLIENT_URL=http://localhost:3000  
  
# 📁 File Upload  
MAX_FILE_SIZE=5000000  
FILE_UPLOAD_PATH=./uploads  
  
# 🛡️ Optional: For production  
BCRYPT_ROUNDS=12
```

### 🌐 Frontend (.env.local)

```bash
# ⚡ API Configuration  
REACT_APP_API_URL=http://localhost:5000/api  
REACT_APP_ENV=development  
  
# 🚀 Optional: Feature flags  
REACT_APP_ENABLE_ANALYTICS=true  
REACT_APP_MAX_FILE_SIZE=5MB
```

---

## 📜 Scripts

### 📦 Root Package.json

```json
{  
  "scripts": {  
    "dev": "concurrently \"npm run server\" \"npm run client\"",  
    "server": "cd backend && npm run dev",  
    "client": "cd frontend && npm start",  
    "build": "cd frontend && npm run build",  
    "install-deps": "cd backend && npm install && cd ../frontend && npm install"  
  }  
}
```

### ⚙️ Backend Scripts

```json
{  
  "scripts": {  
    "dev": "nodemon server.js",  
    "start": "node server.js",  
    "seed": "node scripts/seed.js",  
    "test": "jest",  
    "test:watch": "jest --watch"  
  }  
}
```

### 🌐 Frontend Scripts

```json
{  
  "scripts": {  
    "start": "react-scripts start",  
    "build": "react-scripts build",  
    "test": "react-scripts test",  
    "eject": "react-scripts eject"  
  }  
}
```

---

## 📚 Libraries Used

### 🌐 Frontend Dependencies

| Library | Version | Purpose |
|---------|---------|---------|
| **react** | ^18.2.0 | 🌐 Core React framework |
| **react-dom** | ^18.2.0 | 🖥️ React DOM rendering |
| **react-router-dom** | ^6.8.0 | 🛣️ Client-side routing |
| **zustand** | ^4.3.6 | 🏪 Lightweight state management |
| **axios** | ^1.3.4 | ⚡ HTTP client for API calls |
| **tailwindcss** | ^3.2.7 | 🎨 Utility-first CSS framework |
| **lucide-react** | ^0.320.0 | 🔥 Modern icon library |
| **react-beautiful-dnd** | ^13.1.1 | 🔄 Drag and drop functionality |
| **recharts** | ^2.8.0 | 📊 Chart library for analytics |
| **react-hot-toast** | ^2.4.1 | 🔔 Toast notifications |

### ⚙️ Backend Dependencies

| Library | Version | Purpose |
|---------|---------|---------|
| **express** | ^4.18.2 | ⚙️ Web application framework |
| **mongoose** | ^7.0.3 | 💾 MongoDB object modeling |
| **jsonwebtoken** | ^9.0.0 | 🔑 JWT token generation/verification |
| **bcryptjs** | ^2.4.3 | 🔒 Password hashing |
| **cors** | ^2.8.5 | 🌐 Cross-origin resource sharing |
| **dotenv** | ^16.0.3 | 🔧 Environment variable loading |
| **multer** | ^1.4.5 | 📁 Multipart form data handling |
| **express-validator** | ^6.15.0 | ✅ Input validation middleware |
| **helmet** | ^6.1.5 | 🛡️ Security header middleware |
| **morgan** | ^1.10.0 | 📊 HTTP request logging |

### 🛠️ Development Dependencies

| Library | Version | Purpose |
|---------|---------|---------|
| **nodemon** | ^2.0.22 | 🔄 Development server auto-restart |
| **concurrently** | ^7.6.0 | ⚡ Run multiple npm scripts |
| **jest** | ^29.5.0 | 🧪 JavaScript testing framework |
| **supertest** | ^6.3.3 | 🔬 HTTP assertion testing |

---

## 🔒 Authentication & Security

### 🔑 JWT Implementation

- **🎯 Token Generation:** On successful login/registration
- **💾 Token Storage:** Secure httpOnly cookies (production) or localStorage (development)
- **🔄 Token Refresh:** Automatic refresh before expiration
- **🛡️ Protected Routes:** Middleware validates JWT on sensitive endpoints

### 🛡️ Security Features

- **🔒 Password Hashing:** Bcrypt with configurable rounds
- **✅ Input Validation:** Express-validator for all user inputs
- **🌐 CORS Configuration:** Restrict origins to known frontend domains
- **⚡ Rate Limiting:** Prevent API abuse (optional enhancement)
- **🛡️ Helmet Middleware:** Security headers (XSS, CSRF protection)
- **📁 File Upload Security:** File type and size validation

### 📋 Data Validation

```javascript
// 👤 User registration validation  
{  
  firstName: { required: true, minLength: 2 },  
  lastName: { required: true, minLength: 2 },  
  email: { required: true, isEmail: true, unique: true },  
  password: { required: true, minLength: 6 },  
  company: { required: true },  
  role: { required: true }  
}  
  
// 📝 Application validation  
{  
  candidateName: { required: true, minLength: 2 },  
  role: { required: true, minLength: 2 },  
  yearsOfExperience: { required: true, min: 0, max: 50 },  
  resumeLink: { required: true, isURL: true },  
  status: { enum: ['Applied', 'Interview', 'Offer', 'Rejected'] }  
}
```

---

## 📁 Project Structure

```
📂 talent-tracker/  
├── 📂 backend/                     # ⚙️ Node.js + Express API  
│   ├── 📂 controllers/  
│   │   ├── 🔐 authController.js  
│   │   ├── 📝 applicationController.js  
│   │   └── 📊 analyticsController.js  
│   ├── 📂 models/  
│   │   ├── 👤 User.js             # User mongoose model  
│   │   └── 📝 Application.js      # Application mongoose model  
│   ├── 📂 routes/  
│   │   ├── 🔐 auth.js  
│   │   ├── 📝 applications.js  
│   │   └── 📊 analytics.js  
│   ├── 📂 middleware/  
│   │   ├── 🔑 auth.js             # JWT verification  
│   │   ├── ✅ validation.js       # Input validation  
│   │   └── 📁 upload.js           # File upload handling  
│   ├── 📂 uploads/                # Local file storage  
│   ├── 📂 utils/  
│   │   ├── 🔑 jwt.js  
│   │   └── ✅ validation.js  
│   ├── ⚙️ server.js               # Express app entry point  
│   └── 📦 package.json  
├── 📂 frontend/                    # 🌐 React application  
│   ├── 📂 public/  
│   │   ├── 🌐 index.html  
│   │   └── 🎯 favicon.ico  
│   ├── 📂 src/  
│   │   ├── 📂 components/  
│   │   │   ├── 📋 KanbanBoard.jsx  
│   │   │   ├── ➕ ApplicationModal.jsx  
│   │   │   ├── 📊 AnalyticsDashboard.jsx  
│   │   │   └── 🔍 FilterBar.jsx  
│   │   ├── 📂 Pages/  
│   │   │   ├── 🏠 HomePage.jsx    # Main dashboard  
│   │   │   ├── 🔐 Login.jsx  
│   │   │   └── 👤 Register.jsx  
│   │   ├── 📂 Store/              # Zustand stores  
│   │   │   ├── 📝 applicationStore.js  
│   │   │   └── 🔐 authStore.js  
│   │   ├── 📂 utils/  
│   │   │   ├── ⚡ api.js          # Axios configuration  
│   │   │   └── 📋 constants.js  
│   │   ├── 📂 styles/  
│   │   │   └── 🎨 globals.css  
│   │   ├── 🌐 App.js  
│   │   └── 📍 index.js  
│   └── 📦 package.json  
├── 📂 docs/                       # 📚 Documentation  
├── 🚫 .gitignore  
├── 📖 README.md  
└── 📦 package.json                # Root package.json
```

---

## 🗺️ Roadmap / Bonus

### 🚀 Phase 1 Enhancements

- **📧 Email notifications** for status changes
- **🔄 Bulk operations** (multi-select, bulk status updates)
- **🔍 Advanced search** with saved filters
- **📊 Export functionality** (CSV, PDF reports)

### ⭐ Phase 2 Features

- **📅 Interview scheduling** integration
- **🤖 Resume parsing** with AI/ML
- **👥 Team collaboration** (multiple recruiters)
- **💬 Candidate communication** portal

### 🌟 Phase 3 Advanced

- **🔗 Integration with job boards** (LinkedIn, Indeed)
- **📈 Advanced analytics** (hiring funnel, time-to-hire)
- **📱 Mobile app** (React Native)
- **🔗 Webhook support** for external integrations

---

## 🎬 Demo Video

**🎬 Watch Full Demo Video**

Complete walkthrough featuring:

- 🔐 User authentication flow
- 📝 Creating and managing applications
- 📋 Kanban drag-and-drop functionality
- 📊 Real-time analytics dashboard
- 🌙 Dark/light theme switching
- 📱 Mobile responsive design
- 📁 File upload and validation

**🌟 Live Demo:** https://talent-tracker-demo.vercel.app

**🔑 Demo Credentials:**
- **Email:** demo@talenttracker.com
- **Password:** demo123

---

## 📄 License

**📜 MIT © 2025 Your Name**

**Built with ❤️ using the MERN Stack** 🚀
