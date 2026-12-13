# CSE343 Lab 9 — Course Management API

A course-management backend built with **Node.js**, **Express**, **MongoDB**, **Mongoose**, and an **Express Router**. It implements the required CRUD operations for a Udemy-style course collection.

## Features

- Course schema with title, description, instructor, price, category, and enrolled students.
- `enrolledStudents` defaults to `0`.
- Express middleware and static frontend files.
- Router-level organization under `/api/courses`.
- Create, read, update, and delete endpoints.
- MongoDB connection through `MONGODB_URI`.
- Demo memory store when no MongoDB URI is configured, allowing endpoint testing without credentials.

## Run the project

```bash
npm install
cp .env.example .env
# Add a valid MongoDB Atlas URI to .env for persistent storage.
npm start
```

Open <http://localhost:5000> to view the demonstration page.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server and database mode |
| GET | `/api/courses` | List all courses |
| GET | `/api/courses/:id` | Get one course |
| POST | `/api/courses` | Create a course |
| PUT | `/api/courses/:id` | Update a course |
| DELETE | `/api/courses/:id` | Delete a course |

Example request body:

```json
{
  "title": "Modern JavaScript",
  "description": "Learn JavaScript from fundamentals to APIs.",
  "instructor": "Maya Hassan",
  "price": 29.99,
  "category": "Web Development"
}
```

## Submission evidence

The `report/` directory contains the lab report and screenshots of the running page and tested API responses. The project was tested locally with the demo store because no MongoDB credentials were provided in the lab environment. Setting `MONGODB_URI` switches the same model and routes to MongoDB.
