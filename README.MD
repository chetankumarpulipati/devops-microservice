# HealthDataSvc

HealthDataSvc is a Node.js RESTful API for managing health data, including user authentication and patient records. It uses PostgreSQL for data storage and Redis for session management.

## Features

- User registration and login with JWT authentication
- Patient CRUD operations (see `/api/patients`)
- PostgreSQL database integration
- Redis-backed session management
- Dockerized for easy deployment
- CI/CD pipeline with GitHub Actions and Vercel support

## Tech Stack

- Node.js, Express
- PostgreSQL
- Redis
- Docker & Docker Compose
- GitHub Actions (CI/CD)
- Vercel (deployment)

## Getting Started

### Prerequisites

- [Docker](https://www.docker.com/get-started)
- [Node.js](https://nodejs.org/) (for local development)

### Environment Variables

Create a `.env` file in the project root with the following (example values):

```
PORT=5001
DB_USER=postgres
DB_HOST=postgres
DB_NAME=healthdata
DB_PASSWORD=postgres
DB_PORT=5432
JWT_SECRET=your_jwt_secret
SESSION_SECRET=your_session_secret
REDIS_URL=redis://redis:6379
NODE_ENV=development
```

### Running Locally with Docker

1. Build and start all services:

   ```sh
   docker-compose up --build
   ```

2. The API will be available at `http://localhost:5001`.

### Database

- The PostgreSQL database is initialized using `init.sql`.
- Default tables: `users`, `patients`.

### API Endpoints

#### Auth

- `POST /register` — Register a new user
- `POST /login` — Login and receive JWT

#### Patients

- `GET /api/patients` — List patients (protected)
- `POST /api/patients` — Add patient (protected)
- `GET /api/patients/:id` — Get patient by ID (protected)
- `PUT /api/patients/:id` — Update patient (protected)
- `DELETE /api/patients/:id` — Delete patient (protected)

#### Health Check

- `GET /health` — Returns `{ status: "ok" }`

### Authentication

- Use the JWT token from `/login` in the `Authorization: Bearer <token>` header for protected routes.

### Running Tests

> No tests are currently specified. Add your tests and update the `test` script in `package.json`.

### Deployment

- The project is configured for deployment on Vercel.
- GitHub Actions workflow (`.github/workflows/main.yml`) runs tests and deploys on push to `master`.

## Project Structure

```
.
├── app.js                # Main Express app
├── db.js                 # Database connection
├── src/
│   └── auth.js           # Authentication logic
├── routes/
│   └── patients.js       # Patient routes (not shown here)
├── init.sql              # DB schema
├── Dockerfile
├── docker-compose.yml
├── package.json
├── vercel.json
└── README.MD
```

## License

MIT (add your license here)
