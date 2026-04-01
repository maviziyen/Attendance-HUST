# Milestones

## Milestone 1: Backend Foundation (Generate Backend First)
- Initialize Express app and MongoDB connection.
- Add Firebase token verification middleware.
- Implement models: `User`, `Session`, `Attendance`.
- Add secure middleware and request validation.
- Done when health endpoint and auth-protected test route work.

## Milestone 2: Core Attendance APIs
- Implement `POST /api/create-session`.
- Implement `POST /api/mark-attendance`.
- Implement `GET /api/attendance/:sessionId`.
- Add duplicate attendance prevention and time-window checks.
- Done when student can mark once for an active session.

## Milestone 3: Geofencing + Haversine
- Add Haversine distance utility.
- Enforce radius validation in attendance service.
- Return clear fail reasons for out-of-range requests.
- Done when outside-radius submissions are consistently rejected.

## Milestone 4: Anti-GPS Spoofing
- Reject mock location and stale GPS samples.
- Reject low-accuracy samples over policy threshold.
- Add risk engine: emulator/dev-mode/missing integrity token/impossible travel.
- Block attendance when risk score exceeds `MAX_SPOOF_RISK_SCORE`.
- Persist `riskScore` and `riskReasons` in attendance logs.
- Done when spoof-like submissions are rejected with traceable reasons.

## Milestone 5: Optional Guards
- Add session code check.
- Add optional required Wi-Fi SSID check.
- Add QR fallback token for edge cases.
- Done when lecturer can configure these checks per session.

## Milestone 6: Mobile App
- Firebase login/signup.
- Fetch active sessions.
- Capture location and submit attendance with token.
- Register push token and display success/failure feedback.
- Done when student can authenticate and mark attendance end-to-end.

## Milestone 7: Admin/Lecturer Dashboard
- Create sessions from web panel.
- View attendance list and export CSV.
- Surface risk score/reasons for audit.
- Done when lecturers can operate sessions without mobile app.

## Milestone 8: Production Hardening
- HTTPS, strict CORS, rate limiting, structured logs.
- Cloud deployment for backend + DB.
- Monitoring and backup strategy.
- Done when staging environment passes test checklist.
