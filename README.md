# CourseHub – Course Management API

My first project using **Express.js** 🚀

I built this project to practice backend development with Node.js and Express.js, and understand how a frontend communicates with a REST API.

## Features

- Create a new course.
- Get all courses.
- Get a single course by ID.
- Update an existing course.
- Delete a course.
- Search courses by title.
- Input validation and error handling.
- Simple responsive dashboard.

## Tech Stack

- Node.js
- Express.js
- JavaScript (ES Modules)
- HTML5 & CSS3
- Vanilla JavaScript
- Express Validator

## Running the Project

Clone the repository:

```bash
git clone https://github.com/OmarEhab262/CourseHub.git
cd coursehub
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node server.js
```

Open the application:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint           | Description         |
| ------ | ------------------ | ------------------- |
| GET    | `/api/courses`     | Get all courses     |
| GET    | `/api/courses/:id` | Get a single course |
| POST   | `/api/courses`     | Create a course     |
| PATCH  | `/api/courses/:id` | Update a course     |
| DELETE | `/api/courses/:id` | Delete a course     |

## What I Learned

- Understanding Express.js and how to create a server.
- Working with routes and controllers.
- Handling HTTP requests and responses.
- Implementing CRUD operations.
- Using middleware and request validation.
- Connecting a frontend to a backend API using Fetch.

## Note

This is my first Express.js project, built as a hands-on learning experience. Course data is currently stored in an in-memory array, so it resets when the server restarts.

**More improvements coming soon!** 🚀
