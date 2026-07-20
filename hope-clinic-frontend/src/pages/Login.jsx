import { useState } from "react";
import { FiMail, FiLock, FiWifiOff } from "react-icons/fi";
import Brand from "../components/Brand";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await onLogin(form);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-screen__top">
        <Brand />

        <h1>Bienvenue</h1>

        <p>
          Connectez-vous à votre espace Hope Clinic.
        </p>
      </div>

      <form
        className="auth-card"
        onSubmit={submit}
      >
        <label>
          Adresse e-mail

          <div className="field">
            <FiMail />

            <input
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm({
                  ...form,
                  email: event.target.value,
                })
              }
              required
            />
          </div>
        </label>

        <label>
          Mot de passe

          <div className="field">
            <FiLock />

            <input
              type="password"
              value={form.password}
              onChange={(event) =>
                setForm({
                  ...form,
                  password: event.target.value,
                })
              }
              required
            />
          </div>
        </label>

        {error && (
          <p className="alert alert--error">
            {error}
          </p>
        )}

        <button
          className="primary-button"
          disabled={loading}
        >
          {loading
            ? "Connexion…"
            : "Se connecter"}
        </button>

        <div className="offline-note">
          <FiWifiOff />

          <span>
            Les données essentielles restent disponibles hors connexion.
          </span>
        </div>
      </form>
    </div>
  );
}
