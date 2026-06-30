import {
  FiUsers,
  FiCalendar,
  FiClipboard,
  FiAlertTriangle,
  FiPlus,
  FiActivity,
  FiHeart,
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

function MidwifeDashboard({ patients, rdvs, cons, queue, setModal }) {
  return (
    <>
      <section className="hero">
        <div>
          <span className="eyebrow">Sage-femme · suivi prénatal</span>

          <h3>Suivi des grossesses, constantes et rendez-vous.</h3>

          <p>
            Accompagner les patientes, suivre les consultations prénatales,
            surveiller les signes d’alerte et préparer les prochains rendez-vous.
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
          <FiHeart />
          <b>{patients.filter((p) => p.profileCompleted).length} dossier(s) complet(s)</b>
          <span>{queue.length} action(s) hors-ligne</span>
        </div>
      </section>

      <section className="stats-grid">
        <Card icon={<FiUsers />} label="Patientes suivies" value={patients.length} />

        <Card icon={<FiCalendar />} label="RDV" value={rdvs.length} />

        <Card
          icon={<FiClipboard />}
          label="Consultations"
          value={cons.length}
        />

        <Card
          icon={<FiAlertTriangle />}
          label="À surveiller"
          value={patients.filter((p) => p.risk !== "low").length}
          danger
        />
      </section>
    </>
  );
}

export default MidwifeDashboard;