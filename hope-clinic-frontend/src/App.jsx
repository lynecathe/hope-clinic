import { useCallback, useEffect, useState } from "react";
import "./App.css";

import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";

import AppShell from "./components/AppShell";

import {
  PatientList,
  Appointments,
  Consultations,
  Statistics,
  Pregnancy,
  Profile,
} from "./pages/Modules";

import { authApi } from "./services/api";
import { ROLE_CONFIG } from "./data/demoData";

function normalizeUser(user) {
  const role = String(user.role || "PATIENT").toUpperCase();

  return {
    ...user,
    role,
    roleLabel:
      user.roleLabel ||
      ROLE_CONFIG[role]?.label ||
      role,
  };
}

export default function App() {
  const [stage, setStage] = useState("splash");
  const [activePage, setActivePage] = useState("home");

  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem(
        "hopeclinic_user"
      );

      return savedUser
        ? normalizeUser(JSON.parse(savedUser))
        : null;
    } catch {
      return null;
    }
  });

  const finishSplash = useCallback(() => {
    setStage(user ? "app" : "login");
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(
        "hopeclinic_user",
        JSON.stringify(user)
      );
    }
  }, [user]);

  async function login(credentials) {
    const response = await authApi.login(credentials);
    const normalizedUser = normalizeUser(response);

    setUser(normalizedUser);
    setActivePage("home");
    setStage("app");
  }

  async function register(payload) {
    return authApi.registerPatient(payload);
  }

  function logout() {
    localStorage.removeItem("hopeclinic_user");
    setUser(null);
    setStage("login");
    setActivePage("home");
  }

  if (stage === "splash") {
    return <Splash onDone={finishSplash} />;
  }

  if (!user || stage === "login") {
    return <Login onLogin={login} />;
  }

  console.log("PAGE ACTIVE :", activePage);
  let page = (
    <Home
      user={user}
      onNavigate={setActivePage}
    />
  );

  if (activePage === "patients") {
    page = <PatientList />;
  }

  if (activePage === "appointments") {
    page = <Appointments />;
  }

  if (activePage === "consultations") {
    page = <Consultations />;
  }

  if (activePage === "statistics") {
    page = <Statistics />;
  }

  if (activePage === "pregnancy") {
    page = <Pregnancy />;
  }

if (activePage === "profile") {
  page = (
    <div style={{ padding: 30 }}>
      <h1 style={{ color: "red" }}>PAGE PROFIL</h1>
    </div>
  );
}

  if (activePage === "registration") {
    page = (
      <Register
        onSubmit={register}
        onBack={() => setActivePage("home")}
      />
    );
  }

  return (
    <AppShell
      user={user}
      activePage={activePage}
      onNavigate={setActivePage}
      onLogout={logout}
    >
      {page}
    </AppShell>
  );
}