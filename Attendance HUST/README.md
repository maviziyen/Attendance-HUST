# Attendance HUST (Full Stack, Location-Restricted)

Production-ready starter for a geofenced student attendance system.

## Folder Structure

```text
Attendance HUST/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      services/
      utils/
      validators/
      app.js
      server.js
    .env.example
    package.json
  mobile/
    src/
      screens/
      services/
      utils/
      config.js
      styles.js
    .env.example
    App.js
    app.json
    package.json
  web-admin/
    src/
    .env.example
    package.json
```

## Implemented Features

- Firebase email/password authentication (mobile)
- Backend token verification with Firebase Admin SDK
- Role model: `student`, `lecturer`, `admin`
- Lecturer session creation with:
  - class name
  - latitude/longitude
  - radius
  - start/end time
  - optional session code
  - optional required Wi-Fi SSID
- Student attendance marking with:
  - active time-window check
  - geofence check using Haversine formula
  - one attendance per student/session
  - mock-location rejection flag support
- Push notifications:
  - student Expo push token registration
  - automatic broadcast when lecturer creates a session
- QR fallback:
  - each session gets a generated `qrToken`
  - student can submit QR token when GPS check fails
- Stronger anti-spoofing:
  - reject stale location samples
  - reject low-accuracy location samples
  - include integrity token field for attestation integration
- Lecturer dashboard:
  - view attendance list by session
  - CSV export endpoint
- Web admin dashboard (`web-admin`):
  - lecturer login
  - create sessions
  - view own sessions
  - attendance lookup and CSV download
- Security middleware:
  - `helmet`, `cors`, `hpp`, `express-mongo-sanitize`
  - Zod schema validation for request bodies

## API Endpoints

- `POST /api/create-session`
- `POST /api/mark-attendance`
- `GET /api/attendance/:sessionId`
- `GET /api/attendance/:sessionId/export.csv`
- `GET /api/sessions/active`
- `GET /api/sessions/mine`
- `POST /api/sync-profile`
- `POST /api/notifications/register-token`

## Key Location Validation Logic

Backend uses `calculateDistanceMeters` in `backend/src/utils/haversine.js`.

Flow:
1. Session must be active and inside time window.
2. Duplicate attendance is rejected.
3. Optional checks: session code and required Wi-Fi SSID.
4. Reject stale or low-accuracy location samples.
5. If `deviceMeta.mockLocation` is true, request is rejected.
6. Distance between session coordinates and student coordinates is computed.
7. If outside radius, valid QR token can be used as fallback.
8. Attendance stores method (`gps` or `qr`) and risk score.

## Setup Instructions

### 1) Prerequisites

- Node.js 18+
- MongoDB Atlas or self-hosted MongoDB
- Firebase project with Email/Password auth enabled
- Expo CLI (optional but recommended)

### 2) Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# fill all env values
npm run dev
```

Backend runs on `http://localhost:5000`.

### 3) Mobile Setup

```bash
cd mobile
npm install
cp .env.example .env
# set EXPO_PUBLIC_* values
npm start
```

Run via Expo Go or Android/iOS emulator.

### 4) Web Admin Setup

```bash
cd web-admin
npm install
cp .env.example .env
npm run dev
```

## Sample Environment Variables

Use:
- `backend/.env.example`
- `mobile/.env.example`

## Cloud/Production Notes

- Deploy backend to Render, Railway, Fly.io, or AWS.
- Use managed MongoDB (Atlas).
- Force HTTPS in production and set strict CORS origins.
- Configure Firebase service account securely in platform secrets.
- Add rate limiting (`express-rate-limit`) and centralized logging (Winston/OpenTelemetry) before go-live.

## Optional Extensions

- Play Integrity / DeviceCheck attestation verification
- Real QR scanner in mobile app (`expo-camera`)
- Device fingerprint anomaly scoring
- BLE beacon/NFC classroom verification
