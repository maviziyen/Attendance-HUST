const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const req = async (token, method, path, body) => {
  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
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
  syncProfile: (token, payload) => req(token, "POST", "/sync-profile", payload),
  mySessions: (token) => req(token, "GET", "/sessions/mine"),
  createSession: (token, payload) => req(token, "POST", "/create-session", payload),
  attendance: (token, id) => req(token, "GET", `/attendance/${id}`)
};
