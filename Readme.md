## ⚙️ Project Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/vighnesh-git/HRMS_System
cd hrms-project
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the **backend** folder:

```env
PORT=5000
MONGO_URI="your_mongodb_connection_string"
JWT_SECRET="your_jwt_secret"
```

Run the backend server:

```bash
npm run dev
```

Backend will run on:

```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the **frontend** folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## 🔗 API Endpoints (Sample)

### Authentication

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| POST   | /api/auth/login    | Login user        |
| POST   | /api/auth/register | Register employee |

### Employees (Admin Only)

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| POST   | /api/employees     | Add employee      |
| GET    | /api/employees     | Get all employees |
| PUT    | /api/employees/:id | Update employee   |
| DELETE | /api/employees/:id | Delete employee   |

### Attendance

| Method | Endpoint                     | Description      |
| ------ | ---------------------------- | ---------------- |
| POST   | /api/attendance              | Mark attendance  |
| GET    | /api/attendance/employee/:id | View by employee |
| GET    | /api/attendance/date/:date   | View by date     |

### Leave Management

| Method | Endpoint        | Description            |
| ------ | --------------- | ---------------------- |
| POST   | /api/leaves     | Apply for leave        |
| GET    | /api/leaves     | View leave requests    |
| PUT    | /api/leaves/:id | Approve / Reject leave |

---

## 🔐 Role-Based Access Explanation

| Role         | Access                                                   |
| ------------ | -------------------------------------------------------- |
| Admin        | Full access to employees, attendance, and leave approval |
| Employee     | Can mark attendance and apply for leave                  |
| Unauthorized | Access blocked using JWT middleware                      |

JWT tokens are validated on all protected routes using middleware.
