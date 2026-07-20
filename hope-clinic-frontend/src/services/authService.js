import { apiRequest } from "./api";

const CURRENT_USER_KEY = "hopeclinic_current_user";

export async function login(email, password) {
  const user = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email,
      password,
    }),
  });

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(user)
  );

  return user;
}

export async function register(patientData) {
  try {
    const user = await apiRequest("/auth/register/patient", {
      method: "POST",
      body: JSON.stringify(patientData),
    });

    return {
      success: true,
      user,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
}

export function getCurrentUser() {
  const savedUser = localStorage.getItem(CURRENT_USER_KEY);

  return savedUser ? JSON.parse(savedUser) : null;
}

export function logout() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

// Cette fonction n’est plus utile,
// mais on la garde pour éviter de casser App.jsx.
export function initializeUsers() {
  return null;
}