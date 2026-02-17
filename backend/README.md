# Kodonin Backend API

Express + MongoDB API for the Kodonin hospital management system.

## Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI
npm install
node server.js
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Create user (name, email, password, role?)
- `POST /api/auth/login` - Login (email, password)

### Appointments
- `POST /api/appointments` - Create appointment
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/queue` - Get waiting appointments

### Beds
- `GET /api/beds` - Get all beds
- `PATCH /api/beds/:id` - Update bed availability (body: { isAvailable: true/false })

## Response Format

Success: `{ success: true, data: ... }`  
Error: `{ success: false, message: "..." }`
