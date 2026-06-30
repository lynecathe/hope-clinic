import {
  FiUsers,
  FiCalendar,
  FiClipboard,
  FiAlertTriangle,
  FiPlus,
  FiActivity,
} from "react-icons/fi";

function Card({ icon, label, value, danger }) {
  return (
    <div className={`stat-card ${danger ? "danger" : ""}`}>
      <div className="stat-icon">{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function DoctorDashboard({
  patients,
  rdvs,
  cons,
  queue,
  setModal,
}) {
  return (
    <>
      <section className="hero">
        <div>
          <span className="eyebrow">Médecin · suivi médical</span>

          <h3>Suivi prénatal et alertes médicales en temps réel.</h3>

          <p>
            Créer des dossiers, ajouter des consultations, planifier des
            rendez-vous et suivre les patientes à risque.
          </p>

          <div className="hero-actions">
            <button onClick={() => setModal("patient")}>
              <FiPlus />
              Nouvelle patiente
            </button>

            <button className="white-btn" onClick={() => setModal("rdv")}>
              <FiCalendar />
              Nouveau RDV
            </button>
          </div>
        </div>

        <div className="hero-card">
          <FiActivity />
          <b>{queue.length} action(s) hors-ligne</b>
          <span>{cons.length} consultation(s)</span>
        </div>
      </section>

      <section className="stats-grid">
        <Card icon={<FiUsers />} label="Patientes" value={patients.length} />

        <Card icon={<FiCalendar />} label="RDV" value={rdvs.length} />

        <Card
          icon={<FiAlertTriangle />}
          label="Urgences"
          value={patients.filter((p) => p.risk === "high").length}
          danger
        />

        <Card
          icon={<FiClipboard />}
          label="Consultations"
          value={cons.length}
        />
      </section>
    </>
  );
}

export default DoctorDashboard;