# Student Management REST API

A RESTful backend to register, view, search, update and delete student records, built with **Node.js**, **Express.js** and **MySQL**.

## Features
- Full CRUD for students (Create, Read, Update, Delete)
- Search by name, email or department (`?search=`)
- Input validation with clear error messages
- Duplicate email protection (409 Conflict)
- MySQL connection pool with a startup connectivity check
- Parameterized queries (protects against SQL injection)

## Tech Stack
Node.js · Express.js · MySQL (`mysql2`) · dotenv · cors

## Project Structure
```
student-management-api/
├── src/
│   ├── server.js     # app entry, middleware, error handling
│   ├── db.js         # MySQL pool + connectivity check
│   ├── routes.js     # student CRUD endpoints
│   └── validate.js   # request validation
├── schema.sql        # database + table creation
├── student-api.postman_collection.json
├── .env.example
└── package.json
```

## Getting Started
1. Clone the repo and install dependencies
   ```bash
   git clone <your-repo-url>
   cd student-management-api
   npm install
   ```
2. Create the database
   ```bash
   mysql -u root -p < schema.sql
   ```
3. Configure environment: copy `.env.example` to `.env` and set your MySQL credentials
4. Start the server
   ```bash
   npm start
   ```
   Console shows `MySQL connected successfully` and `Server running on http://localhost:5000`.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/students` | Register a student |
| GET | `/api/students` | Get all students (`?search=keyword` optional) |
| GET | `/api/students/:id` | Get a student by ID |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Sample request body
```json
{
  "name": "Pugalenthi P",
  "email": "pugal@example.com",
  "phone": "9876543210",
  "department": "CSE (AI & ML)",
  "year": 3
}
```

### Status codes
`200` OK · `201` Created · `400` Validation error · `404` Not found · `409` Duplicate email · `500` Server error

## Testing with Postman
Import `student-api.postman_collection.json` and run the requests in order.

## Author
Pugalenthi P — B.E. CSE (AI & ML), CSI College of Engineering
