import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import { api } from "./api";

export default function App() {
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sessions, setSessions] = useState([]);
  const [sessionId, setSessionId] = useState("");
  const [attendanceCount, setAttendanceCount] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    className: "Cloud Systems",
    latitude: "",
    longitude: "",
    radiusMeters: "80",
    startsAt: new Date().toISOString(),
    endsAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    sessionCode: "",
    requiredWifiSsid: ""
  });

  const login = async () => {
    try {
      setError("");
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await cred.user.getIdToken();
      await api.syncProfile(idToken, {
        fullName: cred.user.displayName || "Lecturer",
        role: "lecturer",
        department: "",
        studentId: "",
        lecturerInviteCode: ""
      });
      setToken(idToken);
      setMessage("Logged in");
    } catch (e) {
      setError(e.message);
    }
  };

  const loadSessions = async () => {
    try {
      const data = await api.mySessions(token);
      setSessions(data.sessions || []);
    } catch (e) {
      setError(e.message);
    }
  };

  const createSession = async () => {
    try {
      const payload = {
        ...form,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        radiusMeters: Number(form.radiusMeters)
      };
      const data = await api.createSession(token, payload);
      setMessage(`Created: ${data.session._id} | QR: ${data.qrPayload}`);
      await loadSessions();
    } catch (e) {
      setError(e.message);
    }
  };

  const loadAttendance = async () => {
    try {
      const data = await api.attendance(token, sessionId);
      setAttendanceCount((data.records || []).length);
    } catch (e) {
      setError(e.message);
    }
  };

  const downloadCsv = async () => {
    try {
      const base = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
      const response = await fetch(`${base}/attendance/${sessionId}/export.csv`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) {
        throw new Error("CSV export failed");
      }
      const csv = await response.text();
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `attendance-${sessionId}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="wrap">
      <h1>Attendance HUST Admin Dashboard</h1>

      {!token ? (
        <section className="card">
          <h2>Login</h2>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
          <button onClick={login}>Login</button>
        </section>
      ) : (
        <>
          <section className="card">
            <h2>Create Session</h2>
            {Object.keys(form).map((key) => (
              <input
                key={key}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                placeholder={key}
              />
            ))}
            <button onClick={createSession}>Create</button>
          </section>

          <section className="card">
            <h2>My Sessions</h2>
            <button onClick={loadSessions}>Refresh</button>
            <ul>
              {sessions.map((s) => (
                <li key={s._id}>
                  {s.className} - {new Date(s.startsAt).toLocaleString()} - {s._id}
                </li>
              ))}
            </ul>
          </section>

          <section className="card">
            <h2>Attendance Lookup</h2>
            <input value={sessionId} onChange={(e) => setSessionId(e.target.value)} placeholder="Session ID" />
            <button onClick={loadAttendance}>Load</button>
            <button onClick={downloadCsv}>Download CSV</button>
            <p>Total present: {attendanceCount}</p>
          </section>
        </>
      )}

      {message ? <p className="ok">{message}</p> : null}
      {error ? <p className="err">{error}</p> : null}
    </div>
  );
}
