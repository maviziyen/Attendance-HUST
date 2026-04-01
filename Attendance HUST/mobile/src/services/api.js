import { API_BASE_URL } from "../config";

const request = async ({ token, method, path, body }) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
};

export const api = {
  syncProfile: (token, payload) => request({ token, method: "POST", path: "/sync-profile", body: payload }),
  getActiveSessions: (token) => request({ token, method: "GET", path: "/sessions/active" }),
  getMySessions: (token) => request({ token, method: "GET", path: "/sessions/mine" }),
  markAttendance: (token, payload) => request({ token, method: "POST", path: "/mark-attendance", body: payload }),
  createSession: (token, payload) => request({ token, method: "POST", path: "/create-session", body: payload }),
  getSessionAttendance: (token, sessionId) => request({ token, method: "GET", path: `/attendance/${sessionId}` }),
  registerPushToken: (token, pushToken) =>
    request({ token, method: "POST", path: "/notifications/register-token", body: { pushToken } })
};
