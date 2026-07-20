import { DEMO_USERS } from "../data/demoData";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";
const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
  });

  if (!response.ok) {
    let message = "Une erreur est survenue.";
    try {
      const data = await response.json();
      message = data.message || message;
    } catch {
      // réponse vide
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}

function demoLogin({ email, password }) {
  const user = DEMO_USERS.find((item) => item.email === email && item.password === password);
  if (!user) throw new Error("Identifiants incorrects.");
  const { password: _ignored, ...safeUser } = user;
  return Promise.resolve(safeUser);
}

export const authApi = {
  login(credentials) {
    return DEMO_MODE
      ? demoLogin(credentials)
      : request("/auth/login", { method: "POST", body: JSON.stringify(credentials) });
  },
  registerPatient(payload) {
    if (DEMO_MODE) {
      return Promise.resolve({
        id: Date.now(),
        ...payload,
        role: "PATIENT",
        trackingNumber: `HC-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9999) + 1).padStart(4, "0")}`,
      });
    }
    return request("/auth/register/patient", { method: "POST", body: JSON.stringify(payload) });
  },
};
