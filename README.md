# SW Technologies MERN App

Full-stack MERN website for SW Technologies with the original React/Vite frontend preserved and connected to a new Express, MongoDB, JWT-authenticated backend.

## Project Structure

```txt
Root/
├── client/   # React + Vite frontend
├── server/   # Express + MongoDB backend
├── package.json
└── README.md
```

## Features

- Contact form stored in MongoDB
- Newsletter subscriptions with duplicate protection
- Free quote modal with MongoDB persistence
- Register, login, JWT profile, and logout flow
- Admin-only dashboard for contacts, users, and quote requests
- Protected backend routes with role-based middleware
- Admin seed script

## Environment Variables

Create `server/.env` from `server/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/swtechnologies
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
ADMIN_NAME=Admin User
ADMIN_EMAIL=admin@swtechnologies.com
ADMIN_PASSWORD=Admin@12345
```

Create `client/.env` from `client/.env.example` if your API URL changes:

```env
VITE_API_URL=http://localhost:5000/api
```

## Setup

Install frontend dependencies:

```bash
cd client
npm install
```

Install backend dependencies:

```bash
cd server
npm install
```

Or from the root:

```bash
npm install
npm run install-all
```

## Run Locally

Start MongoDB locally, then seed the admin account:

```bash
cd server
npm run seed:admin
```

Run backend:

```bash
cd server
npm run dev
```

Run frontend:

```bash
cd client
npm run dev
```

With root dependencies installed, you can run both together:

```bash
npm run dev
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000`

## Admin Credentials

- Email: `admin@swtechnologies.com`
- Password: `Admin@12345`

Change these values in `server/.env` before seeding for a real project.

## API Routes

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

### Contact

- `POST /api/contact`

### Newsletter

- `POST /api/newsletter/subscribe`

### Quote

- `POST /api/quote`

### Admin

Admin routes require a valid admin JWT in the `Authorization: Bearer <token>` header.

- `GET /api/admin/contacts`
- `DELETE /api/admin/contacts/:id`
- `GET /api/admin/users`
- `GET /api/admin/quotes`

## Notes

- JWT tokens expire in 7 days.
- Passwords are hashed with `bcryptjs`.
- The frontend stores the JWT and user summary in `localStorage`.
- The admin dashboard is available at `/admin` after logging in as an admin.
