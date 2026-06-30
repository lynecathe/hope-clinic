import { useState } from "react";

function Register({ onRegister, goToLogin }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "patient",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }

    onRegister({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      password: form.password,
      role: form.role,
    });
  }

  return (
    <div className="auth-card">
      <h2>Créer un compte</h2>

      <p>
        Créez votre compte Hope Clinic. Si vous êtes patiente, votre dossier
        médical sera complété après l’inscription.
      </p>

      <form onSubmit={handleSubmit}>
        <label>
          Prénom
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Nom
          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Mot de passe
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Confirmer le mot de passe
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Rôle
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="patient">Patiente</option>
            <option value="doctor">Médecin</option>
            <option value="midwife">Sage-femme</option>
            <option value="admin">Administrateur</option>
          </select>
        </label>

        <button type="submit">
          Créer le compte
        </button>
      </form>

      <p>
        Déjà un compte ?{" "}
        <button className="link-btn" onClick={goToLogin}>
          Se connecter
        </button>
      </p>
    </div>
  );
}

export default Register;