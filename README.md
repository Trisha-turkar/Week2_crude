# 🔐 Authentication System

A secure and responsive Authentication System built using **Node.js**, **Express.js**, **MySQL**, **JWT**, and **bcrypt**. This project demonstrates user authentication with secure password hashing, JSON Web Token (JWT) based authorization, and a modern user interface.

---

## 📌 Features

- User Registration
- Secure User Login
- Password Encryption using bcrypt
- JWT Token Authentication
- Protected Dashboard
- User Session Management
- Secure Logout
- Responsive & Modern UI
- MySQL Database Integration
- REST API Backend

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MySQL

### Authentication & Security
- JWT (JSON Web Token)
- bcrypt

### Packages Used
- express
- mysql2
- bcrypt
- jsonwebtoken
- body-parser
- cors
- dotenv

---

# 📂 Project Structure

```
Authentication_System/
│
├── login.html
├── register.html
├── Dashboard.html
│
├── server.js
├── auth.js
├── db.js
│
├── package.json
├── package-lock.json
│
└── README.md
```

---

# ⚙️ Working Flow

### Step 1: User Registration

- User enters Username, Email, and Password.
- Password is encrypted using bcrypt.
- User information is stored securely in the MySQL database.

↓

### Step 2: User Login

- User enters Username and Password.
- Server verifies credentials.
- If authentication is successful:
  - JWT Token is generated.
  - User information is returned.
  - Token is stored in Local Storage.

↓

### Step 3: Dashboard

- Dashboard checks whether a valid JWT token exists.
- If token is available:
  - User can access the dashboard.
  - Username and Email are displayed.
- Otherwise, the user is redirected to the Login page.

↓

### Step 4: Logout

- Local Storage is cleared.
- User session ends.
- User is redirected to Login page.

---

# 🔄 Authentication Flow

```
User
   │
   ▼
Register
   │
   ▼
MySQL Database
   │
   ▼
Login
   │
   ▼
Password Verification
   │
   ▼
JWT Token Generated
   │
   ▼
Token Stored in Browser
   │
   ▼
Dashboard Access
   │
   ▼
Logout
```

---

# 🗄️ Database Schema

### Users Table

| Field | Type |
|--------|------|
| id | INT (Primary Key) |
| username | VARCHAR(100) |
| email | VARCHAR(100) |
| password | VARCHAR(255) |

---

# 🚀 Installation

## 1. Clone Repository

```bash
git clone https://github.com/your-username/authentication-system.git
```

## 2. Navigate into Project

```bash
cd authentication-system
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Configure Database

Create a MySQL database.

Example:

```sql
CREATE DATABASE authentication_system;
```

Create Users Table:

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255)
);
```

Update **db.js**

```javascript
host: "localhost",
user: "root",
password: "your_password",
database: "authentication_system"
```

---

## 5. Run Server

```bash
node server.js
```

Server starts at

```
http://localhost:3000
```

---

# 📷 Screenshots

Add screenshots here after uploading them.

Example:

```
screenshots/
│
├── login.png
├── register.png
└── dashboard.png
```

Then include:

```markdown
## Login Page

![Login](screenshots/login.png)

## Register Page

![Register](screenshots/register.png)

## Dashboard

![Dashboard](screenshots/dashboard.png)
```

---

# 🔒 Security Features

- Password Hashing using bcrypt
- JWT Authentication
- Protected Routes
- Secure User Sessions
- Unauthorized Access Prevention

---

# 📌 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /register | Register New User |
| POST | /login | Login User |

---

# 📈 Future Improvements

- Forgot Password
- Email Verification
- Password Reset
- Profile Update
- User Roles (Admin/User)
- Two-Factor Authentication (2FA)
- Profile Picture Upload

---

# 👨‍💻 Author

**Trisha Turkar**

Computer Science Student | Full Stack Developer

---

# ⭐ If you like this project

Give this repository a ⭐ on GitHub.
