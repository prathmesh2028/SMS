# EduSmart - Student Management System 🎓

A modern, full-stack Student Management System built with **React** (Vite) and **Node.js** (Express + SQLite). Features role-based access for Students, Teachers, Admins, and Parents with a premium glassmorphism UI.

![Dashboard Preview](client/public/vite.svg) *Add a screenshot here*

## 🚀 Features

- **Role-Based Access Control**:
  - **Admin**: User management (CRUD), System Overview.
  - **Teacher**: Class management, Attendance (Grid View), Marks (Table), Material Uploads.
  - **Student**: View Attendance, Marks, Download Materials.
  - **Parent**: Track child's progress.
- **Modern UI**: Glassmorphism design, animated transitions (Framer Motion), ShadCN UI components.
- **Data Visualization**: Interactive charts using Recharts.
- **Secure Auth**: JWT-based authentication with password hashing.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, ShadCN UI, Framer Motion, Axios.
- **Backend**: Node.js, Express.js, SQLite (Better-SQLite3), JSON Web Tokens.

---

## 📦 How to Run on Another PC

Follow these steps to set up the project after cloning from GitHub.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher) installed.

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd SMS
```

### 2. Setup Backend
The backend runs on port `5000` and uses a local SQLite file (no external DB setup needed).

```bash
cd server
npm install

# Create Environment File
# Windows (PowerShell)
cp .env.example .env 
# Mac/Linux
# cp .env.example .env

# Seed the database
node src/utils/seed.js 
# Start the server
node src/app.js
```
*Leave this terminal running.*

### 3. Setup Frontend
The frontend runs on port `5173` (default Vite port).

Open a **new terminal** window:
```bash
cd client
npm install
npm run dev
```

### 4. Access the App
Open your browser and go to:
[http://localhost:5173](http://localhost:5173)

### 🔐 Demo Credentials

| Role    | Email              | Password |
|---------|--------------------|----------|
| **Admin**   | `admin@test.com`   | `123456` |
| **Teacher** | `teacher@test.com` | `123456` |
| **Student** | `student@test.com` | `123456` |
| **Parent**  | `parent@test.com`  | `123456` |

---

## 📂 Project Structure

```
SMS/
├── client/           # React Frontend
│   ├── src/
│   │   ├── components/ # UI & Shared Components
│   │   ├── pages/      # Dashboard Views by Role
│   │   └── services/   # API Axios Instance
├── server/           # Node.js Backend
│   ├── src/
│   │   ├── controllers/# Logic for routes
│   │   ├── models/     # Database queries
│   │   └── routes/     # API endpoints
│   └── database.sqlite # (Created after running app)
└── README.md         # This file
```
