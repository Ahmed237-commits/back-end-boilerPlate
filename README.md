# Backend Boilerplate

A reusable Node.js and Express.js backend boilerplate designed to provide a solid foundation for building REST APIs and backend applications.

This project was built with a modular architecture and includes authentication, authorization, validation, error handling, security middleware, logging, API documentation, automated testing, and Docker support.

The goal of this boilerplate is to avoid repeating the same backend setup for every new project and instead start with a structured and production-oriented foundation.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Authentication](#authentication)
- [Authorization](#authorization)
- [Validation](#validation)
- [Error Handling](#error-handling)
- [Security](#security)
- [Rate Limiting](#rate-limiting)
- [Logging](#logging)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Docker](#docker)
- [Health Check](#health-check)
- [Environment Variables](#environment-variables)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Available Scripts](#available-scripts)
- [API Base URL](#api-base-url)
- [Authentication Endpoints](#authentication-endpoints)
- [User Endpoints](#user-endpoints)
- [Using the Boilerplate in Another Project](#using-the-boilerplate-in-another-project)
- [Development Workflow](#development-workflow)
- [Production Considerations](#production-considerations)
- [Development Workflow](#development-workflow)
- [Production Considerations](#production-considerations)
- [Development Philosophy & AI-Assisted Development](#development-philosophy--ai-assisted-development)
- [License](#license)

---

## Overview

This boilerplate provides a structured backend foundation using Node.js, Express.js, MongoDB, and Mongoose.

It follows a modular approach where each major feature is organized into its own module.

The project currently contains authentication and user management functionality, while the architecture is designed to make it easy to add additional modules such as:

- Courses
- Products
- Orders
- Payments
- Categories
- Reviews
- Notifications
- Progress tracking
- Enrollments

The existing authentication and user system can be reused across these projects without rebuilding the backend foundation from scratch.

---

## Features

### Core

- Express.js REST API
- Modular backend architecture
- CommonJS module system
- Environment-based configuration
- MongoDB integration using Mongoose

### Authentication

- User registration
- User login
- JWT access tokens
- Refresh tokens
- Logout
- Refresh token endpoint
- Forgot password flow
- Reset password flow
- Email verification flow
- Password hashing using bcrypt

### Authorization

- Authentication middleware
- Role-based authorization
- Permission-based authorization
- Protected routes
- User permission checks

### Validation

- Request validation using Zod
- Validation for request body
- Validation for query parameters
- Validation for route parameters
- Authentication input validation
- User input validation

### Error Handling

- Centralized 404 handling
- Centralized error handler
- HTTP status codes
- Structured JSON error responses
- Logging of application errors

### Security

- Helmet
- CORS
- Rate limiting
- JWT authentication
- Password hashing
- Environment variables for secrets
- Protected routes
- Authorization middleware

### Logging

- Winston
- Morgan
- HTTP request logging
- Application error logging
- Database connection logging
- SMTP connection logging

### API Documentation

- Swagger
- Swagger UI
- Documented authentication endpoints
- Documented API structure
- Interactive API testing through Swagger UI

### Testing

- Jest
- Supertest
- Basic application tests
- Integration tests
- Authentication API tests
- User API tests

### Docker

- Dockerfile
- Docker Compose
- Node.js Alpine image
- Production dependency installation
- Non-root container user
- Environment variable injection
- Docker health check
- MongoDB Atlas support
- `.dockerignore`

---

## Tech Stack

### Runtime

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Authentication and Security

- JSON Web Token
- bcryptjs
- Passport
- Passport JWT
- Helmet
- CORS
- express-rate-limit

### Validation

- Zod

### Logging

- Winston
- Morgan
- Pino
- Pino HTTP

### Email

- Nodemailer

### API Documentation

- Swagger JSDoc
- Swagger UI Express

### Testing

- Jest
- Supertest

### Development

- Nodemon
- ESLint
- Prettier
- Husky
- lint-staged

### Containerization

- Docker
- Docker Compose

---

## Project Structure

```text
back-end/
│
├── config/
│   ├── cors.js
│   ├── helmet.js
│   ├── index.js
│   ├── logger.js
│   ├── mail.js
│   ├── mongoose.js
│   ├── passport.js
│   ├── rateLimiter.js
│   ├── swagger.js
│   └── ...
│
├── middlewares/
│   ├── auth.js
│   ├── authorize.js
│   ├── error.js
│   ├── validate.js
│   └── ...
│
├── modules/
│   ├── auth/
│   │   ├── auth.controller.js
│   │   ├── auth.route.js
│   │   ├── auth.service.js
│   │   ├── auth.validation.js
│   │   └── ...
│   │
│   └── user/
│       ├── user.controller.js
│       ├── user.model.js
│       ├── user.routes.js
│       ├── user.service.js
│       ├── user.validation.js
│       └── ...
│
├── routes/
│   └── index.js
│
├── scripts/
│   └── seedAdmin.js
│
├── tests/
│   ├── integration/
│   │   ├── auth.test.js
│   │   └── users.test.js
│   │
│   ├── basic.test.js
│   └── test.js
│
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
├── README.md
└── server.js
````

---

## Architecture

The project follows a modular architecture.

Each feature is separated into its own module instead of placing all controllers, services, models, and validation files in global folders.

For example:

modules/
└── user/
    ├── user.model.js
    ├── user.service.js
    ├── user.controller.js
    ├── user.routes.js
    └── user.validation.js

This makes the project easier to maintain and makes it possible to add new features without modifying unrelated parts of the application.

A typical request follows this flow:

Client
  |
  v
Route
  |
  v
Validation Middleware
  |
  v
Authentication Middleware
  |
  v
Authorization Middleware
  |
  v
Controller
  |
  v
Service
  |
  v
Model
  |
  v
MongoDB
```

The controller handles the HTTP layer, while the service layer contains the main business logic.

This separation keeps controllers relatively clean and makes the business logic easier to test and reuse.

---

## Authentication

The authentication system uses JWT access tokens and refresh tokens.

### Access Token

The access token is used to access protected API endpoints.

It is sent through the HTTP Authorization header:

```text
Authorization: Bearer <access-token>
```

The JWT contains information such as:

* User ID
* Token type
* Issued-at timestamp
* Expiration time

The current access token expiration is configured through the environment configuration.

### Refresh Token

The refresh token is used to generate a new access token without requiring the user to log in again.

The project separates access token configuration from refresh token configuration.

This allows the access token to have a relatively short lifetime while the refresh token remains valid for a longer period.

### Password Security

Passwords are hashed using bcrypt before being stored in the database.

Plain-text passwords are never stored in the database.

---

## Authorization

Authentication answers:

"Who is this user?"

Authorization answers:

"What is this user allowed to do?"

The project uses authorization middleware to check permissions.

For example:

```js
authorize("user.create")
```

or:

```js
authorize("user.read")
```

This allows protected routes to specify the required permission.

Example:

```text
POST /api/v1/users
```

requires:

```text
user.create
```

while:

```text
GET /api/v1/users
```

requires:

```text
user.read
```

This makes the permission system reusable when additional modules are added.

---

## Validation

Request validation is handled using Zod.

Validation is applied before the controller is executed.

For example:

```js
router.post(
  "/",
  validate(userValidation.createUser),
  auth(),
  authorize("user.create"),
  userController.createUser
);
```

The request passes through validation before reaching the controller.

Validation is used for:

* Request body
* Query parameters
* Route parameters
* Authentication requests
* User requests

This prevents invalid data from reaching the business logic layer.

---

## Error Handling

The application uses centralized error handling.

Two main middleware functions are used:

```text
notFound
errorHandler
```

The `notFound` middleware handles requests to routes that do not exist.

Example response:

```json
{
  "success": false,
  "message": "Route not found"
}
```

The centralized error handler catches application errors and returns a consistent JSON response.

Example:

```json
{
  "success": false,
  "message": "Error message"
}
```

Application errors are also passed to the logger.

---

## Security

Several security layers are included in the boilerplate.

### Helmet

Helmet is used to add common HTTP security headers.

### CORS

CORS is configured through a dedicated middleware configuration.

This keeps CORS configuration separate from the main application file.

### Password Hashing

Passwords are hashed using bcryptjs.

### JWT Authentication

Protected endpoints require a valid JWT access token.

### Authorization

Protected operations require the correct permissions.

### Environment Variables

Sensitive configuration such as:

* Database credentials
* JWT secrets
* Email credentials
* Application configuration

is stored through environment variables rather than hard-coded in the source code.

---

## Rate Limiting

The project uses `express-rate-limit`.

Rate limiting helps protect endpoints from excessive requests.

Authentication-related endpoints are especially important to protect because they can be targeted by repeated login or registration attempts.

The rate limiter is configured separately inside:

```text
config/rateLimiter.js
```

It can be adjusted based on the requirements of the application.

---

## Logging

The application uses multiple logging tools for different purposes.

### Morgan

Morgan is used for HTTP request logging.

Example:

```text
GET /api/v1/users 401 8.497 ms - 43
```

### Winston

Winston is used for application-level logging.

It can log:

* Errors
* Database connection status
* SMTP connection status
* Application events

This separation makes it easier to understand what is happening at both the HTTP and application levels.

---

## API Documentation

Swagger is included for API documentation.

Swagger UI provides an interactive interface where developers can inspect the available endpoints and their expected requests and responses.

After running the application, open:

```text
http://localhost:8000/docs
```

The documentation can be used by:

* Backend developers
* Frontend developers
* Mobile developers
* Developers integrating with the API
* Future maintainers of the project

As new modules are added, their endpoints can be documented using Swagger annotations.

---

## Testing

The project uses Jest and Supertest for automated testing.

The testing setup contains both basic tests and integration tests.

### Basic Tests

Basic tests verify that the testing environment itself is working correctly.

### Integration Tests

Integration tests test API endpoints through the actual Express application.

For example:

```text
POST /api/v1/auth/register
POST /api/v1/auth/login
GET /api/v1/users
```

This allows the request to go through the real middleware, validation, controller, service, and database layers.

### Running Tests

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run coverage:

```bash
npm run test:coverage
```

### Running a Specific Test

Example:

```bash
npx jest tests/integration/auth.test.js
```

For debugging:

```bash
npx jest tests/integration/auth.test.js --runInBand --detectOpenHandles
```

---

## Docker

The application supports Docker for consistent development and deployment environments.

The Docker setup consists of:

```text
Dockerfile
docker-compose.yml
.dockerignore
```

### Dockerfile

The Dockerfile uses:

```text
node:20-alpine
```

The Alpine image provides a lightweight Node.js environment.

Dependencies are installed inside the container rather than relying on dependencies installed on the host machine.

The production image installs production dependencies using:

```bash
npm ci --omit=dev
```

The container also runs the application using a non-root user.

This reduces unnecessary privileges inside the container.

### Docker Compose

Docker Compose is used to simplify running the application.

Start the application:

```bash
docker compose up --build
```

Stop the application:

```bash
docker compose down
```

The backend is exposed on port:

```text
8000
```

The application can then be accessed through:

```text
http://localhost:8000
```

---

## Docker Environment

The application uses the `.env` file during Docker Compose runtime.

The `.env` file is intentionally excluded from the Docker build context through `.dockerignore`.

Environment variables are passed to the container using:

```yaml
env_file:
  - .env
```

This prevents secrets from being copied into the Docker image.

---

## Health Check

The application provides a health endpoint:

```text
GET /health
```

Expected response:

```json
{
  "success": true,
  "message": "Server is healthy"
}
```

Docker Compose uses this endpoint as a container health check.

The health check periodically verifies that the Express server is actually responding.

A running container is therefore not automatically considered healthy unless the application itself responds successfully.

You can check the container status using:

```bash
docker ps
```

A healthy container should display:

```text
(healthy)
```

---

## Environment Variables

Create a `.env` file in the root directory.

The exact variables depend on the configuration used by the application.

A typical configuration includes:

```env
NODE_ENV=development
PORT=8000

MONGODB_URI=your_mongodb_connection_string

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=30d

SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASSWORD=your_smtp_password
```

Do not use the example values in production.

Never commit the actual `.env` file to GitHub.

Use `.env.example` to document the required variables without exposing secrets.

---

## Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
```

Move into the project:

```bash
cd back-end
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```text
.env
```

Configure the required environment variables.

---

## Running the Application

### Development

Run the application using Nodemon:

```bash
npm run dev
```

The server will start on:

```text
http://localhost:8000
```

### Production

Run:

```bash
npm start
```

---

## Available Scripts

| Command                 | Description                                 |
| ----------------------- | ------------------------------------------- |
| `npm run dev`           | Starts the development server using Nodemon |
| `npm start`             | Starts the application using Node.js        |
| `npm test`              | Runs the Jest test suite                    |
| `npm run test:watch`    | Runs Jest in watch mode                     |
| `npm run test:coverage` | Generates a test coverage report            |
| `npm run seed:admin`    | Seeds an admin user                         |

---

## API Base URL

The main API prefix is:

```text
/api/v1
```

Therefore, the local API base URL is:

```text
http://localhost:8000/api/v1
```

---

## Authentication Endpoints

### Register

```http
POST /api/v1/auth/register
```

Creates a new user account.

Example request:

```json
{
  "name": "Ahmed",
  "email": "ahmed@example.com",
  "password": "Password123"
}
```

### Login

```http
POST /api/v1/auth/login
```

Authenticates a user and returns the user information together with access and refresh tokens.

### Logout

```http
POST /api/v1/auth/logout
```

Logs out the authenticated user.

### Refresh Tokens

```http
POST /api/v1/auth/refresh-tokens
```

Generates new authentication tokens using the refresh token.

### Forgot Password

```http
POST /api/v1/auth/forgot-password
```

Starts the password recovery process.

### Reset Password

```http
POST /api/v1/auth/reset-password
```

Resets the user's password using the password reset flow.

### Verify Email

```http
GET /api/v1/auth/verify-email
```

Verifies a user's email address.

---

## User Endpoints

All user endpoints are protected by authentication and authorization middleware.

### Create User

```http
POST /api/v1/users
```

Permission:

```text
user.create
```

### Get Users

```http
GET /api/v1/users
```

Permission:

```text
user.read
```

### Get User

```http
GET /api/v1/users/:userId
```

Permission:

```text
user.read
```

### Update User

```http
PATCH /api/v1/users/:userId
```

Permission:

```text
user.update
```

### Delete User

```http
DELETE /api/v1/users/:userId
```

Permission:

```text
user.delete
```

---

## Using the Boilerplate in Another Project

This project is designed to be reused.

For example, when starting a new project such as an educational platform, the existing authentication and user management functionality can be kept while new business modules are added.

Example:

```text
new-project/
│
├── modules/
│   ├── auth/
│   ├── user/
│   ├── course/
│   ├── lesson/
│   ├── enrollment/
│   └── progress/
│
├── config/
├── middlewares/
├── routes/
└── tests/
```

The existing boilerplate provides the foundation while the new project-specific modules contain the business logic.

This approach avoids rebuilding common backend functionality for every project.

---

## Development Workflow

A typical development workflow for a new project using this boilerplate is:

```text
1. Start from the boilerplate
        |
        v
2. Configure environment variables
        |
        v
3. Connect MongoDB
        |
        v
4. Add project-specific modules
        |
        v
5. Add validation
        |
        v
6. Add services and controllers
        |
        v
7. Add routes
        |
        v
8. Add Swagger documentation
        |
        v
9. Add integration tests
        |
        v
10. Run security checks
        |
        v
11. Run Docker
        |
        v
12. Deploy
```

---

## Adding a New Module

A new module should follow the existing module structure.

For example, a course module can be created as:

```text
modules/course/
├── course.model.js
├── course.service.js
├── course.controller.js
├── course.routes.js
└── course.validation.js
```

The module can then be registered inside the main routes:

```js
router.use("/courses", courseRoutes);
```

This keeps the project modular and prevents the main application from becoming difficult to maintain.

---

## Production Considerations

Before deploying a project based on this boilerplate, review the following:

### Environment Variables

Use production secrets and never commit them to source control.

### CORS

Restrict allowed origins instead of allowing unrestricted access when appropriate.

### Rate Limiting

Adjust rate limits according to the expected traffic and endpoint sensitivity.

### Database

Use a secure MongoDB deployment and restrict database network access appropriately.

### JWT Secrets

Use strong, unique secrets for access and refresh tokens.

### Logging

Avoid logging passwords, tokens, secrets, or sensitive user information.

### Docker

Use the production Docker configuration and avoid installing development dependencies inside the production image.

### HTTPS

Use HTTPS in production to protect authentication credentials and API traffic.

---

## Git and Version Control

The repository should not include sensitive or generated files such as:

```text
.env
node_modules/
coverage/
*.log
```

These files are excluded through `.gitignore` and `.dockerignore` where appropriate.

The `.env.example` file can be committed to document the required environment variables.

---

## Project Status

Version:

```text
1.0.0
```

The current version provides the core backend foundation required to start building API-driven applications.

Future projects can extend the boilerplate by adding new business modules without changing the existing authentication, security, testing, documentation, and infrastructure foundation.

---
---

## Development Philosophy & AI-Assisted Development

This boilerplate was developed with the goal of building a backend foundation that is not only functional, but also understandable, reusable, maintainable, and extensible.

During the development process, AI was used as a development assistant rather than as a replacement for engineering decisions.

AI assistance was mainly used for:

- Exploring implementation approaches
- Reviewing code structure
- Identifying potential edge cases
- Debugging errors and unexpected behavior
- Comparing different implementation patterns
- Improving documentation
- Reviewing API design
- Generating ideas for testing scenarios
- Explaining unfamiliar concepts during development

The important part of the process was not simply generating code, but understanding, reviewing, modifying, testing, and integrating the generated suggestions into the actual architecture of the project.

### My Role

The architecture, technology choices, implementation decisions, integration, testing, debugging, and final code review were handled as part of the development process.

I worked through the backend layer by layer, including:

- Application configuration
- Database connection
- Mongoose models
- Authentication
- JWT access tokens
- Refresh tokens
- Password hashing
- Authorization and permissions
- Request validation
- Controllers
- Services
- Routes
- Error handling
- Security middleware
- Rate limiting
- Logging
- Email configuration
- Swagger documentation
- Automated testing
- Docker
- Docker Compose
- Environment configuration
- Git and GitHub workflow

When AI suggested an implementation, it was treated as a starting point that needed to be understood and verified rather than blindly copied.

This distinction is important because the purpose of this project is not to demonstrate the ability to generate code, but the ability to understand a backend system and make engineering decisions around it.

### Why AI Was Used

Modern software development increasingly involves working with AI-assisted tools.

Instead of treating AI as something that writes the entire application automatically, I used it similarly to an additional development resource.

For example, when encountering an error, the process was generally:

Problem
   |
   v
Understand the error
   |
   v
Investigate possible causes
   |
   v
Use AI to explore solutions
   |
   v
Evaluate the suggested solutions
   |
   v
Implement the appropriate solution
   |
   v
Run tests
   |
   v
Verify the result


This workflow helped speed up development while keeping the engineering decisions under human control.

### What This Project Represents

This project represents a practical approach to backend development where tools, frameworks, documentation, testing, and AI-assisted development are combined to build a reusable engineering foundation.

The main objective was to understand why each layer exists and how the layers communicate with each other.

For example, authentication is not treated simply as "adding JWT".

It involves understanding:

Request
   |
   v
Route
   |
   v
Validation
   |
   v
Authentication
   |
   v
Authorization
   |
   v
Controller
   |
   v
Service
   |
   v
Database

The same principle was applied to the rest of the application.

### AI as a Tool, Not an Abstraction Layer

One of the main principles followed during development was:

> AI should accelerate understanding and implementation, not replace understanding.

A generated solution is only useful when the developer can explain:

* Why it exists
* What problem it solves
* Why it was implemented this way
* What alternatives exist
* What its limitations are
* How it behaves when something goes wrong

This is especially important in backend development because small architectural decisions can affect authentication, security, scalability, testing, and maintainability.

### Final Perspective

The use of AI in this project reflects how I currently approach software development:

Human Engineering Decisions
            +
Technical Understanding
            +
AI-Assisted Problem Solving
            +
Testing and Verification
            =
More Efficient Development


AI helped reduce the time required to research, debug, document, and explore solutions.

The final responsibility, however, remained with the developer to understand the system, evaluate the suggestions, make the appropriate decisions, test the implementation, and maintain the codebase.

This approach allowed the project to be developed faster while still focusing on the underlying engineering principles rather than treating AI-generated code as a black box.

## License

This project is licensed under the ISC License.
