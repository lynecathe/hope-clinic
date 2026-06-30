import { FiShield, FiWifiOff, FiDatabase } from "react-icons/fi";

function AuthPage({ mode, setMode, role, setRole, onSubmit }) {
  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="brand">
          <div className="brand-icon">HC</div>
          <div>
            <h1>Hope Clinic</h1>
            <p>Suivi prénatal</p>
          </div>
        </div>

        <h2>Un suivi prénatal sécurisé, dynamique et offline-first.</h2>

        <p>
          La patiente complète son dossier. Les médecins et sages-femmes suivent
          les consultations, rendez-vous et alertes.
        </p>

        <div className="auth-pills">
          <span><FiShield /> Rôles</span>
          <span><FiWifiOff /> Offline</span>
          <span><FiDatabase /> LocalStorage</span>
        </div>
      </section>

      <section className="auth-card">
        <div className="auth-tabs">
          <button
            className={mode === "login" ? "active" : ""}
            onClick={() => setMode("login")}
          >
            Connexion
          </button>

          <button
            className={mode === "register" ? "active" : ""}
            onClick={() => setMode("register")}
          >
            Inscription
          </button>
        </div>

        <h3>{mode === "login" ? "Connexion" : "Créer un compte"}</h3>

        <form
          className="auth-form"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(new FormData(e.currentTarget));
          }}
        >
          {mode === "register" ? (
            <label>
              Nom complet
              <input name="name" required placeholder="Catherine Ngango" />
            </label>
          ) : (
            <input type="hidden" name="name" value="Catherine Ngango" />
          )}

          <label>
            Email
            <input name="email" type="email" required />
          </label>

          <label>
            Mot de passe
            <input name="password" type="password" required />
          </label>

          <label>
            Rôle
            <select
              name="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Patiente</option>
              <option>Médecin</option>
              <option>Sage-femme</option>
              <option>Administrateur</option>
            </select>
          </label>

          <button>
            {mode === "login" ? "Se connecter" : "Créer le compte"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default AuthPage;