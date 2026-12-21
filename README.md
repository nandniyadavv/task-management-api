# Task Management API

A RESTful Task Management API built using Node.js, Express.js, and MongoDB. It allows users to register, log in, and securely manage their personal tasks with JWT authentication.

## Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected API routes
- Logged-in user profile retrieval
- Create, read, update, and delete tasks (CRUD)
- User-specific task management
- Task pagination
- Search tasks by title
- Filter tasks by status and priority
- Task summary grouped by status
- Input validation and error handling
- Health check endpoint

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Postman

## Project Structure

```text
task-management-api/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── taskController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── Task.js
│   └── User.js
│
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── taskRoutes.js
│
├── postman/
│   └── Task Management API.postman_collection.json
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/nandniyadavv/task-management-api.git
cd task-management-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the placeholder values with your own credentials. Never upload your `.env` file to GitHub.

### 4. Start the server

```bash
npm start
```

If you use nodemon:

```bash
npm run dev
```

The API runs at:

```text
http://localhost:5001
```

## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a user | Public |
| POST | `/api/auth/login` | Log in a user | Public |

### User

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/users/me` | Get logged-in user profile | Protected |

### Tasks

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/tasks` | Create a task | Protected |
| GET | `/api/tasks` | Get all user tasks | Protected |
| GET | `/api/tasks/:id` | Get a task by ID | Protected |
| PUT | `/api/tasks/:id` | Update a task | Protected |
| DELETE | `/api/tasks/:id` | Delete a task | Protected |
| GET | `/api/tasks/summary` | Get task summary | Protected |

### Task Query Parameters

The task listing endpoint supports:

- `page` – Page number
- `limit` – Number of tasks per page
- `search` – Search by task title
- `status` – Filter by Pending, In Progress, or Completed
- `priority` – Filter by Low, Medium, or High

Example:

```text
GET /api/tasks?page=1&limit=10&search=DSA&status=Pending&priority=High
```

## Authentication

Protected endpoints require a JWT token.

Add the following header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Obtain the token by registering or logging in.

## Task Example

```json
{
  "title": "Complete DSA Preparation",
  "description": "Revise data structures and algorithms",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-30"
}
```

Valid status values:

- Pending
- In Progress
- Completed

Valid priority values:

- Low
- Medium
- High

## Health Check

```text
GET /health
```

Returns the current API status.

## Error Handling

The API uses centralized middleware for handling unknown routes and application errors.

Example unauthorized response:

```json
{
  "success": false,
  "message": "Access denied. No token provided."
}
```

## Testing

The API can be tested using Postman.

The Postman collection is available at:

`postman/Task Management API.postman_collection.json`

Import this collection into Postman to test the API endpoints, including:

- User registration and login
- JWT authentication and authorization
- User profile retrieval
- Task CRUD operations
- Pagination, search, and filters
- Task summary
- Invalid task IDs
- Unauthorized requests
- 404 error handling
- Health check

## Security

- Passwords are hashed using bcrypt.
- JWT authentication protects private routes.
- User tasks are scoped to their authenticated account.
- Sensitive environment variables should not be committed to version control.

## Author

**Nandni Yadav**