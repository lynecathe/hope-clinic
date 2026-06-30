import {
  FiUser,
  FiHeart,
  FiCalendar,
  FiActivity,
  FiCheckCircle,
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

function PatientDashboard({ patient, rdvs, setPage }) {
  return (
    <>
      <section className="hero patient-hero">
        <div>
          <span className="eyebrow">Espace patiente</span>

          <h3>
            Bonjour {patient?.firstName}, votre suivi commence ici.
          </h3>

          <p>
            {patient?.profileCompleted
              ? `Grossesse active : ${patient.weeks} semaines.`
              : "Complétez votre dossier médical pour activer le suivi."}
          </p>

          <div className="hero-actions">
            <button onClick={() => setPage("profile")}>
              <FiUser />
              Mon profil
            </button>

            <button
              className="white-btn"
              onClick={() => setPage("pregnancy")}
            >
              <FiHeart />
              Mon suivi
            </button>
          </div>
        </div>
      </section>

      <section className="stats-grid">
        <Card
          icon={<FiHeart />}
          label="Semaines"
          value={patient?.weeks || 0}
        />

        <Card
          icon={<FiActivity />}
          label="Poids"
          value={patient?.weight || "—"}
        />

        <Card
          icon={<FiCheckCircle />}
          label="Tension"
          value={patient?.bloodPressure || "—"}
        />

        <Card
          icon={<FiCalendar />}
          label="RDV"
          value={rdvs.filter((r) => r.patientId === patient?.id).length}
        />
      </section>
    </>
  );
}

export default PatientDashboard;