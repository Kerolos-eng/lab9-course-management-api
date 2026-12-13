# CSE343 Web Development — Lab 9 report

## Course Management API

### Objective

The task was to build a Udemy-style course management backend with Node.js, Express, MongoDB, Mongoose, and Express Router. The application supports CRUD operations for courses.

### Course schema

Each course contains the required fields:

| Field | Type | Rule |
|---|---|---|
| `title` | String | Required |
| `description` | String | Required |
| `instructor` | String | Required |
| `price` | Number | Required, minimum 0 |
| `category` | String | Required |
| `enrolledStudents` | Number | Defaults to 0, minimum 0 |

The schema is defined in `src/models/course.model.js` and is converted into the `Course` Mongoose model.

### Express Router and endpoints

The route logic is separated into `src/routes/course.routes.js` and mounted in the server with `app.use('/api/courses', courseRoutes)`.

| Method | Endpoint | Result |
|---|---|---|
| GET | `/api/courses` | Returns all courses |
| GET | `/api/courses/:id` | Returns one course |
| POST | `/api/courses` | Creates a course |
| PUT | `/api/courses/:id` | Updates a course |
| DELETE | `/api/courses/:id` | Deletes a course |
| GET | `/api/health` | Returns server/database status |

### Testing

All five course operations were tested with sample data. The create test confirmed that `enrolledStudents` is set to `0` when it is omitted. The update test changed the price and enrollment count. The delete test removed the created record, and the final list request returned an empty list.

The project starts with a demo memory store when `MONGODB_URI` is not set. The same Mongoose schema and route logic use MongoDB automatically when a valid MongoDB Atlas connection string is placed in `.env`.

### Screenshots

![Running course management page](screenshots/course-management-ui.png)

*Figure 1. The Express-served frontend displays two course documents loaded through the API.*

![CRUD endpoint test evidence](screenshots/crud-evidence.png)

*Figure 2. Create, read, update, delete, and health endpoint responses.*

### Repository

GitHub repository: [https://github.com/Kerolos-eng/lab9-course-management-api](https://github.com/Kerolos-eng/lab9-course-management-api)

### How to run

```bash
npm install
cp .env.example .env
npm start
```

Open `http://localhost:5000` in a browser.
