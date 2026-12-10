# JobTrack – Job Application Tracker

A MERN full-stack application for tracking job applications, recruitment status, and interview schedules.

## Features
- Register and log in using JWT authentication
- Create, view, update, delete job applications
- Track status: Applied, Shortlisted, Interview, Rejected, Selected
- Search and filter applications
- Dashboard summary cards and status breakdown
- Store interview date and notes
- User-specific data access
- Server-side validation and consistent API errors

## Tech stack
- React + Vite
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- Axios + React Router

## Project structure
```text
JobTrack/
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
│   └── package.json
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
└── README.md
```

## Requirements
- Node.js 20 or newer (LTS recommended)
- npm
- MongoDB local instance or MongoDB Atlas account

## Setup

### 1. Backend
Open a terminal in the `server` folder:

```bash
npm install
```

Copy `.env.example` to `.env` and set your values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/jobtrack
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Health check: `http://localhost:5000/api/health`

### 2. Frontend
Open another terminal in the `client` folder:

```bash
npm install
```

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173`.

## Main API endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create account | No |
| POST | `/api/auth/login` | Log in | No |
| GET | `/api/auth/me` | Current user | Yes |
| GET | `/api/applications` | List/search/filter applications | Yes |
| POST | `/api/applications` | Create application | Yes |
| GET | `/api/applications/:id` | Get one application | Yes |
| PUT | `/api/applications/:id` | Update application | Yes |
| DELETE | `/api/applications/:id` | Delete application | Yes |
| GET | `/api/dashboard/summary` | Dashboard statistics | Yes |

### Application fields
- `company` (required)
- `role` (required)
- `status` (Applied / Shortlisted / Interview / Rejected / Selected)
- `location`
- `jobType`
- `jobUrl`
- `appliedDate`
- `interviewDate`
- `notes`

## Testing checklist
- [ ] Register with valid details
- [ ] Reject invalid registration and duplicate email
- [ ] Log in with correct and incorrect credentials
- [ ] Access protected API without a token (should return 401)
- [ ] Create an application with required fields
- [ ] Edit status and other application details
- [ ] Search by company or role
- [ ] Filter by status
- [ ] Delete an application
- [ ] Confirm one user cannot access another user's records
- [ ] Confirm dashboard counts update after CRUD operations

## Code0 development activity log
The assessment asks you to document 3–5 real Code0 activities. Do not claim activities that you did not perform. Use this table to record your own prompts, review, verification and outcome:

| Activity | Prompt/task given to Code0 | What I independently checked | Outcome |
|---|---|---|---|
| 1. Understand project architecture | Fill in after using Code0 | Fill in | Fill in |
| 2. Review API validation | Fill in after using Code0 | Fill in | Fill in |
| 3. Debug MongoDB/API integration | Fill in after using Code0 | Fill in | Fill in |
| 4. Review React form handling | Fill in after using Code0 | Fill in | Fill in |
| 5. Generate/ review test cases | Fill in after using Code0 | Fill in | Fill in |

## Known limitations
- This assessment version does not include password reset, email notifications, file uploads, or production-grade rate limiting.
- For production deployment, use HTTPS, secure cookie-based token storage, stricter security headers, request rate limiting, logging, and managed secrets.
- The client stores the JWT in localStorage for this learning/demo implementation; understand the XSS trade-off before production use.

## Security notes
- Never commit `.env` files or real credentials.
- Set a unique, long `JWT_SECRET`.
- Restrict database access and use a dedicated MongoDB user for Atlas.
