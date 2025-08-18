# Talent Tracker

Talent Tracker is a **web-based recruitment and talent management system** designed to streamline the hiring pipeline for HR teams and recruiters. It provides candidate tracking, interview scheduling, resume management, analytics, and collaboration tools in one unified platform.

---

## 📌 Project Overview

Recruitment involves multiple moving parts—candidate sourcing, application tracking, interviews, communication, and final onboarding. Managing this manually or across different tools often leads to inefficiency.

**Talent Tracker solves this problem by:**
- Offering a centralized candidate management system  
- Automating repetitive recruitment workflows  
- Enabling team collaboration through a shared platform  
- Providing dashboards & analytics for data-driven hiring decisions  

---

## 🏗️ System Architecture

The project follows a **MERN (MongoDB, Express, React, Node.js) stack architecture**:

scss
Copy
Edit
           ┌─────────────────────────┐
           │        Frontend          │
           │ React.js + Tailwind CSS  │
           └─────────────┬───────────┘
                         │ REST API
           ┌─────────────▼───────────┐
           │        Backend           │
           │ Node.js + Express.js     │
           └─────────────┬───────────┘
                         │
           ┌─────────────▼───────────┐
           │        Database          │
           │ MongoDB (Mongoose ORM)   │
           └─────────────────────────┘
pgsql
Copy
Edit

- **Frontend (React.js)**: Interactive UI for recruiters & HR teams  
- **Backend (Express.js)**: RESTful API handling authentication, candidate/job management, scheduling  
- **Database (MongoDB)**: Stores candidate details, job postings, interview data, and user accounts  
- **Authentication (JWT)**: Secure login and authorization  

---

## 🗂️ Database Schema

### 1. **User Schema**
Stores HR/Admin accounts for authentication & role-based access.
json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashed_password",
  "role": "admin | recruiter",
  "createdAt": "2025-08-18T12:34:56Z"
}
2. Candidate Schema
Tracks all candidate details and progress in the hiring pipeline.

json
Copy
Edit
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+91 9876543210",
  "skills": ["React", "Node.js"],
  "resumeUrl": "uploads/resume.pdf",
  "status": "applied | interview | offered | hired | rejected",
  "jobId": "reference to Job",
  "createdAt": "2025-08-18T12:34:56Z"
}
3. Job Schema
Represents job openings and requirements.

json
Copy
Edit
{
  "title": "Frontend Developer",
  "description": "Responsible for building UI components",
  "department": "Engineering",
  "location": "Remote",
  "createdBy": "User reference",
  "createdAt": "2025-08-18T12:34:56Z"
}
4. Interview Schema
Schedules and tracks interviews.

json
Copy
Edit
{
  "candidateId": "reference to Candidate",
  "interviewer": "User reference",
  "date": "2025-08-20T10:00:00Z",
  "status": "scheduled | completed | canceled",
  "feedback": "Strong technical skills"
}
⚙️ Setup Instructions
1. Clone Repository
bash
Copy
Edit
git clone https://github.com/Satyam-Singh1/Talent_Tracker.git
cd Talent_Tracker
2. Install Dependencies
bash
Copy
Edit
npm install
3. Configure Environment Variables
Create a .env file in the root directory:

ini
Copy
Edit
PORT=3000
NODE_ENV=development

# MongoDB
DB_URI=mongodb://localhost:27017/talent_tracker

# JWT
JWT_SECRET=your_secret_key

# Email (for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
4. Run the Application
Development Mode
bash
Copy
Edit
npm run dev
Production Mode
bash
Copy
Edit
npm start
Visit: http://localhost:3000

🚀 Deployment Instructions
Deploying Backend (Node.js + Express)
Push code to GitHub

Choose a deployment platform:

Heroku (simple setup for Express apps)

Render or Railway (free tiers available)

AWS / Azure / GCP for production-grade deployment

Set environment variables on hosting provider

Connect to a managed MongoDB (MongoDB Atlas recommended)

Deploying Frontend (React.js)
Build the React app:

bash
Copy
Edit
cd client
npm run build
Deploy build folder to:

Vercel or Netlify (recommended for React apps)

GitHub Pages (for static hosting)

Set backend API URL in .env.production file

Database (MongoDB)
Use MongoDB Atlas (cloud-hosted DB)

Update DB_URI in .env with your Atlas connection string

🔒 Security Considerations
Passwords stored securely using bcrypt

JWT tokens for stateless authentication

File uploads restricted by size/type

Regular dependency updates to patch vulnerabilities

📈 Future Enhancements
AI-powered candidate-job matching

Integration with LinkedIn & job boards

Mobile application (React Native)

Video interview support

📬 Contact
Maintainer: Satyam Singh
Project Repo: Talent Tracker
