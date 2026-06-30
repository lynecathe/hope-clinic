function ForgotPassword({ goToLogin }) {
  return (
    <div className="auth-card">
      <h2>Mot de passe oublié</h2>

      <p>
        Entrez votre email. Une procédure de réinitialisation pourra être
        envoyée quand le backend sera connecté.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Fonctionnalité prévue avec le backend Spring Boot.");
        }}
      >
        <label>
          Email
          <input type="email" required />
        </label>

        <button type="submit">
          Envoyer le lien
        </button>
      </form>

      <p>
        <button className="link-btn" onClick={goToLogin}>
          Retour à la connexion
        </button>
      </p>
    </div>
  );
}

export default ForgotPassword;