import { useState } from "react";

function Login({ onLogin, goToRegister }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    onLogin(form);
  }

  return (
    <div className="auth-card">

      <h2>Connexion</h2>

      <p>
        Connectez-vous à votre espace Hope Clinic.
      </p>

      <form onSubmit={handleSubmit}>

        <label>

          Email

          <input
            type="email"
            value={form.email}
            onChange={(e)=>
              setForm({
                ...form,
                email:e.target.value
              })
            }
            required
          />

        </label>

        <label>

          Mot de passe

          <input
            type="password"
            value={form.password}
            onChange={(e)=>
              setForm({
                ...form,
                password:e.target.value
              })
            }
            required
          />

        </label>

        <button type="submit">

          Se connecter

        </button>

      </form>

      <p>

        Pas encore de compte ?

        <button
          className="link-btn"
          onClick={goToRegister}
        >
          Créer un compte
        </button>

      </p>

    </div>
  );
}

export default Login;