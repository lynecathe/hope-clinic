import {
  FiUsers,
  FiShield,
  FiDatabase,
  FiFileText,
} from "react-icons/fi";

function Card({ icon, label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function AdminDashboard({ patients, queue, cons, logs }) {
  return (
    <>
      <section className="hero admin-hero">
        <div>
          <span className="eyebrow">Administration</span>

          <h3>Gestion des utilisateurs, rôles et synchronisation.</h3>

          <p>
            Supervision de l’application Hope Clinic, suivi des accès,
            journal d’activité et données en attente de synchronisation.
          </p>
        </div>
      </section>

      <section className="stats-grid">
        <Card
          icon={<FiUsers />}
          label="Utilisateurs"
          value={patients.length + 8}
        />

        <Card
          icon={<FiShield />}
          label="Rôles"
          value="4"
        />

        <Card
          icon={<FiDatabase />}
          label="À sync"
          value={queue.length}
        />

        <Card
          icon={<FiFileText />}
          label="Logs"
          value={logs.length}
        />
      </section>

      <section className="panel">
        <div className="panel-header">
          <h3>Vue administrateur</h3>
          <span className="tag">Contrôle global</span>
        </div>

        <div className="info-grid">
          <div className="info">
            <span>Patientes enregistrées</span>
            <b>{patients.length}</b>
          </div>

          <div className="info">
            <span>Consultations enregistrées</span>
            <b>{cons.length}</b>
          </div>

          <div className="info">
            <span>Données hors-ligne</span>
            <b>{queue.length}</b>
          </div>

          <div className="info">
            <span>Journal d’activité</span>
            <b>{logs.length}</b>
          </div>
        </div>
      </section>
    </>
  );
}

export default AdminDashboard;