# Campus Portal Management System

## Description

A backend application developed using Node.js, Express.js, MongoDB, and Mongoose. The application provides separate CRUD operations for student and teacher records.

## Features

- Add, view, update, and delete students
- View a selected student by MongoDB ID
- Add, view, update, and delete teachers
- View a selected teacher by MongoDB ID
- Validation and centralized error handling

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Project Structure

```text
config/database.js              MongoDB connection
controllers/studentController.js Student CRUD logic
controllers/teacherController.js Teacher CRUD logic
middleware/errorHandler.js      Centralized error handling
models/Student.js               Student schema and model
models/Teacher.js               Teacher schema and model
routes/studentRoute.js          Student API routes
routes/teacherRoute.js          Teacher API routes
app.js                          Main application file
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
```

5. Start MongoDB, then run:

```bash
npm start
```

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
