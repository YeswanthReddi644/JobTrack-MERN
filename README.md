# JobTrack – Job Application Tracker

A MERN full-stack application that helps users manage job applications, track recruitment progress, and organize interview schedules.

## Features

- User registration and login using JWT authentication.
- Password hashing using bcryptjs.
- Create, view, update, and delete job applications.
- Track application statuses: Applied, Shortlisted, Interview, Rejected, and Selected.
- Search and filter applications.
- Dashboard with application statistics and status breakdown.
- Store company location, job type, application date, interview date, job URL, and notes.
- User-specific application access.
- Server-side validation and centralized error handling.
- Protected API routes using JWT authentication.

- ## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Applications
![Applications](screenshots/applications.png)

### Edit Application
![Edit Application](screenshots/edit-application.png)

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| HTTP Client | Axios |
| Routing | React Router |
| Development Tools | VS Code, Code0, Postman, MongoDB Compass, Git |

## Architecture

JobTrack follows a client-server architecture.

1. **React frontend:** Provides the user interface for authentication, dashboard management, and job application operations.
2. **Express backend:** Exposes REST APIs, handles requests, validates input, and applies authentication middleware.
3. **MongoDB database:** Stores user accounts and job application records.
4. **JWT authentication:** Protects application and dashboard endpoints.
5. **Mongoose models:** Define the User and Application data structures.

### Request flow

```text
User
  |
  v
React Frontend
  |
  v
Axios API Service
  |
  v
Express REST API
  |
  v
Authentication Middleware
  |
  v
Controllers
  |
  v
Mongoose Models
  |
  v
MongoDB Database
```

## Project Structure

```text
JobTrack-MERN/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── README.md
└── package-lock.json
```

## Requirements

- Node.js 20 or newer.
- npm.
- MongoDB Community Server or MongoDB Atlas.
- Git.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YeswanthReddi644/JobTrack-MERN.git
cd JobTrack-MERN
```

### 2. Configure the backend

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file by copying `.env.example`.

Configure the following variables:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/jobtrack
JWT_SECRET=your_random_secret_at_least_32_characters
CLIENT_URL=http://localhost:5173
```

Use a unique random JWT secret. Never commit your actual `.env` file.

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

Health check: `http://localhost:5000/api/health`

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file using `.env.example`.

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open:

`http://localhost:5173`

Make sure MongoDB and the backend are running before using the frontend.

## Main API Endpoints

### Authentication

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Log in | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Job Applications

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/applications` | List, search and filter applications | Yes |
| POST | `/api/applications` | Create an application | Yes |
| GET | `/api/applications/:id` | Get one application | Yes |
| PUT | `/api/applications/:id` | Update an application | Yes |
| DELETE | `/api/applications/:id` | Delete an application | Yes |

### Dashboard

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/dashboard/summary` | Retrieve dashboard statistics | Yes |

## Application Data Fields

| Field | Description |
|---|---|
| company | Company name (required) |
| role | Job role (required) |
| status | Recruitment status |
| location | Job location |
| jobType | Employment type |
| jobUrl | Job posting URL |
| appliedDate | Application date |
| interviewDate | Interview date |
| notes | Additional notes |

## Testing and Verification

The following checks were performed during development:

| Test | Result |
|---|---|
| User registration and login | Verified |
| Application creation | Verified |
| Application editing | Verified |
| Application deletion | Verified |
| Application persistence after refresh | Verified |
| Search and status filtering | Verified |
| Dashboard statistics | Verified |
| Empty required company field | Frontend validation verified |
| Invalid application status | Backend rejection verified |
| Invalid application ID | Controlled error response verified |
| Duplicate email registration | Backend rejection verified |
| Invalid login credentials | HTTP 401 verified |
| Backend health endpoint | HTTP 200 verified |

Additional testing should include unauthenticated access to protected endpoints and cross-user access attempts before final submission.

## Code0 AI Development Activity Log

Code0 was used as a development assistant in VS Code. Its suggestions and changes were reviewed and tested independently.

| Activity | Task performed with Code0 | Independent verification |
|---|---|---|
| 1. Architecture inspection | Inspected the MERN project structure, frontend routes, backend routes, controllers, models and authentication flow. | Reviewed the actual project files and confirmed the reported architecture. |
| 2. Security review | Reviewed authentication, JWT handling, environment variables, API access and potential security weaknesses. | Checked the `.gitignore`, environment examples, authentication middleware and user-scoped database queries. |
| 3. JWT startup validation | Used Code0 to implement startup checks for missing, placeholder and short JWT secrets. | Tested missing, placeholder and short secrets, then verified that a valid secret allowed the backend to start and the health endpoint to respond. |

### How AI assistance helped

- Accelerated understanding of the existing project architecture.
- Helped identify security weaknesses and improvement opportunities.
- Assisted with implementing JWT secret validation.
- Reduced debugging time through code review and suggested fixes.

All AI-generated suggestions were reviewed, and important functionality was independently tested.

## Known Limitations

- Password reset functionality is not implemented.
- Email notifications are not implemented.
- File uploads are not supported.
- Application listing does not currently provide pagination.
- JWT is stored in browser localStorage in this learning/demo implementation.
- Production deployment and monitoring are not configured.

## Security Considerations

- Never commit `.env` files, passwords, JWT tokens, or API keys.
- Use a unique JWT secret of at least 32 characters.
- Keep database credentials private and restrict database access.
- Use HTTPS and secure cookie-based authentication for a production deployment.
- Consider stronger rate limiting, centralized logging, and additional security monitoring before production use.

## Future Improvements

- Password reset and email verification.
- Email notifications for interview schedules.
- Pagination and advanced filtering.
- Production deployment.
- Secure cookie-based authentication.
- Automated backend and frontend tests.

## Author

**Yeswanth Reddy**

GitHub: https://github.com/YeswanthReddi644

---

**Project:** JobTrack – Job Application Tracker  
**Stack:** MongoDB, Express.js, React.js, Node.js
