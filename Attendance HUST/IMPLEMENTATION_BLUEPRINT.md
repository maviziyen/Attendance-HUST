# Full-Stack Attendance Implementation Blueprint

This project follows your requested stack and architecture:

- Mobile: React Native (Expo)
- Backend: Node.js + Express
- Database: MongoDB
- Auth: Firebase Authentication

---

## 1) System Architecture

```text
React Native App
   -> Firebase Auth (email/password)
   -> Firebase ID Token
   -> Backend API (Express)
   -> MongoDB
```

Request flow:
1. User logs in with Firebase.
2. Mobile gets Firebase ID token.
3. Mobile sends `Authorization: Bearer <token>` to backend.
4. Backend verifies token with Firebase Admin SDK.
5. Backend validates session time + geofence + anti-cheat rules.
6. Backend writes attendance record to MongoDB.

---

## 2) Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

You can also run exactly as requested:

```bash
cd backend
node server.js
```

Notes:
- `backend/server.js` is now the root entry file.
- Both `MONGODB_URI` and `MONGO_URI` are supported.

---

## 3) Code Structure

```text
backend/
  src/
    models/
    routes/
    controllers/
    middleware/
    utils/
    services/
    validators/
  server.js

mobile/
  src/
    screens/
    services/
    utils/

web-admin/
  src/
```

---

## 4) Database Models

Main files:
- `backend/src/models/User.js`
- `backend/src/models/Session.js`
- `backend/src/models/Attendance.js`

Mapped to your design:
- Users: Firebase UID, role, profile data
- Sessions: class, geofence, time window, optional code, QR token
- Attendance: student/session/time/location, anti-cheat metadata

---

## 5) Firebase Auth Verification

Main file:
- `backend/src/middleware/auth.js`

What it does:
- Reads bearer token
- Verifies with Firebase Admin
- Loads backend user profile
- Injects `req.user`

---

## 6) Haversine Core Logic

Main file:
- `backend/src/utils/haversine.js`

Used in:
- `backend/src/services/attendanceService.js`

Purpose:
- Compute distance between student GPS coordinates and session location.
- Reject attendance outside allowed radius unless valid QR fallback is supplied.

---

## 7) API Endpoints

Core:
- `POST /api/create-session`
- `POST /api/mark-attendance`
- `GET /api/attendance/:sessionId`

Additional:
- `GET /api/attendance/:sessionId/export.csv`
- `GET /api/sessions/active`
- `GET /api/sessions/mine`
- `POST /api/sync-profile`
- `POST /api/notifications/register-token`

---

## 8) Anti-Cheating Logic

Implemented checks:
- Session active time window required
- One attendance per student/session
- GPS radius validation (Haversine)
- Android mock location flag rejection
- Optional session code
- Optional required Wi-Fi SSID
- Reject stale location sample (`MAX_LOCATION_AGE_SECONDS`)
- Reject low GPS accuracy (`MAX_GPS_ACCURACY_METERS`)
- QR fallback token for edge cases
- Risk scoring persisted per attendance

---

## 9) Mobile App (React Native)

Main files:
- `mobile/src/screens/LoginScreen.js`
- `mobile/src/screens/RegisterScreen.js`
- `mobile/src/screens/StudentHomeScreen.js`
- `mobile/src/screens/LecturerHomeScreen.js`
- `mobile/src/utils/location.js`
- `mobile/src/utils/notifications.js`

Student flow:
1. Login/register with Firebase
2. Fetch active sessions
3. Capture current location
4. Submit attendance with token + location (+ optional code/QR token)
5. Receive success/failure reason

---

## 10) Admin Dashboard (Web)

Folder:
- `web-admin/`

Features:
- Lecturer login
- Create session
- View own sessions
- Attendance lookup
- CSV download

Run:
```bash
cd web-admin
npm install
cp .env.example .env
npm run dev
```

---

## 11) Environment Variables

Backend required:
- `PORT`
- `MONGODB_URI` (or `MONGO_URI`)
- Firebase Admin credentials vars

Anti-cheat tuning:
- `MAX_GPS_ACCURACY_METERS`
- `MAX_LOCATION_AGE_SECONDS`
- `REQUIRED_WIFI_SSID`

Use examples:
- `backend/.env.example`
- `mobile/.env.example`
- `web-admin/.env.example`

---

## 12) Practical Build Roadmap

Phase 1 (Day 1-2): Backend skeleton + DB + models  
Phase 2 (Day 3-4): Firebase auth middleware + role sync  
Phase 3 (Day 5-6): Attendance service + geofence logic  
Phase 4 (Day 7-8): Mobile UI + location capture  
Phase 5 (Day 9+): Anti-cheat hardening + web dashboard + deployment

---

## Final Practical Advice

For real-world campus usage, combine:
- GPS geofence
- strict time window
- session code
- optional Wi-Fi restriction

For high-trust deployments, add platform attestation (Play Integrity / DeviceCheck) and verify it server-side.
