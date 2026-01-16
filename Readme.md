# HRMS

A simple MERN stack app for managing employees, attendance, and leave requests with Admin & Employee roles.

## Features

- Login / Register with JWT
- Admin: Add, edit, delete employees
- Employee: Mark daily attendance (Present/Absent)
- Everyone: Apply for leave 
- Admin: View all attendance + approve/reject leaves
- Role-based dashboard & navigation
- Clean UI with Tailwind CSS

## Tech Stack

**Frontend**  
React (Vite) · React Router · Tailwind CSS · Axios · Context API

**Backend**  
Node.js · Express · MongoDB (Mongoose) · JWT · bcryptjs

## Quick Setup

### Backend

```bash
cd backend
npm install

Update .env:
PORT=5000
MONGO_URI="Enter your Key Here"
JWT_SECRET="supersecretkey"

Run:
Bashnpm run dev

Frontend
cd frontend
npm install

Create .env:
API_URL=http://localhost:5000/api

Run:
Bashnpm run dev