# Campus Portal Management System

## Description

A backend application developed using Node.js, Express.js, MongoDB, and Mongoose. The application provides separate CRUD operations for student and teacher records.

## Features

- Add, view, update, and delete students
- View a selected student by MongoDB ID
- Add, view, update, and delete teachers
- View a selected teacher by MongoDB ID
- Role-based sign-in for Admin, Student, Teacher, and Staff accounts
- Admin account creation and removal
- Student and teacher lists with 5 records per page
- Validation and centralized error handling

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Project Structure

```text
config/bootstrapAdmin.js         Initial admin account setup
config/database.js               MongoDB connection
controllers/authController.js    Sign-in and sign-out logic
controllers/studentController.js Student CRUD logic
controllers/teacherController.js Teacher CRUD logic
controllers/userController.js    Admin account management
middleware/authMiddleware.js     MongoDB-backed sign-in sessions
middleware/errorHandler.js       Centralized error handling
models/PortalSession.js           Sign-in session model
models/Student.js                Student schema and model
models/Teacher.js                Teacher schema and model
models/User.js                   Portal account model
routes/authRoutes.js              Sign-in and sign-out routes
routes/studentRoute.js           Student API routes
routes/teacherRoute.js           Teacher API routes
routes/userRoutes.js             Admin account routes
app.js                            Main application file
```

## Installation

1. Install Node.js and MongoDB.
2. Open the project folder.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file:

```text
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/student_management
BOOTSTRAP_ADMIN_EMAIL=admin@example.com
BOOTSTRAP_ADMIN_PASSWORD=replace-with-a-unique-password-of-at-least-12-characters
```

Use a unique password for `BOOTSTRAP_ADMIN_PASSWORD`. Never commit `.env` or real passwords. On first startup, the application creates this administrator account if no admin account exists.

5. Start MongoDB, then run:

```bash
npm start
```

## Sign-in and accounts

- Open `/login`, choose the account type, then sign in using the account email and password.
- The first admin account is created from `BOOTSTRAP_ADMIN_EMAIL` and `BOOTSTRAP_ADMIN_PASSWORD`.
- Sign in as admin and open **Accounts** to create separate Student, Teacher, Staff, or Admin accounts. New passwords must have at least 8 characters.
- On Render, add `BOOTSTRAP_ADMIN_EMAIL` and `BOOTSTRAP_ADMIN_PASSWORD` under the web service's Environment settings. Do not put real credentials in GitHub.
- Passwords are stored as salted hashes. Sign-in sessions are stored in MongoDB and expire after 8 hours; **Sign out** revokes the current session.
- Student and teacher record management is restricted to signed-in admins. Existing role query strings do not grant access.

## Student API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/students` | Create a student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve one student by ID |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Teacher API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/teachers` | Create a teacher |
| GET | `/api/teachers` | Retrieve all teachers |
| GET | `/api/teachers/:id` | Retrieve one teacher by ID |
| PUT | `/api/teachers/:id` | Update a teacher |
| DELETE | `/api/teachers/:id` | Delete a teacher |

## Database Collections

- `students`: name, email, course, yearLevel, createdAt, updatedAt
- `teachers`: name, email, department, createdAt, updatedAt
