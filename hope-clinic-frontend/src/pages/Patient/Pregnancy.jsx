import { FiAlertTriangle, FiCalendar } from "react-icons/fi";

function Info({ l, v }) {
  return (
    <div className="info">
      <span>{l}</span>
      <b>{v}</b>
    </div>
  );
}

function PatientDetails({ patient }) {
  return (
    <>
      <div className="patient-heading">
        <div className={`avatar large ${patient.risk}`}>
          {patient.firstName[0]}
        </div>

        <div>
          <h3>{patient.name}</h3>
          <p>{patient.id} · {patient.city || "Ville manquante"}</p>
        </div>
      </div>

      <div className="info-grid">
        <Info l="Email" v={patient.email || "Non renseigné"} />
        <Info l="Téléphone" v={patient.phone || "Non renseigné"} />
        <Info l="Grossesse" v={(patient.weeks || 0) + " semaines"} />
        <Info l="Poids" v={patient.weight || "—"} />
        <Info l="Tension" v={patient.bloodPressure} />
        <Info l="Antécédents" v={patient.history || "Non renseignés"} />
      </div>

      <div className={`medical-status ${patient.risk}`}>
        <FiAlertTriangle />

        <div>
          <b>{patient.status}</b>
          <span>Dossier suivi selon les règles Hope Clinic.</span>
        </div>
      </div>
    </>
  );
}

function RdvRow({ r }) {
  return (
    <div className="appointment-row">
      <div className="appointment-icon">
        <FiCalendar />
      </div>

      <div>
        <b>{r.patient}</b>
        <span>{r.type} · {r.professional}</span>
      </div>

      <em>{r.date} · {r.time}</em>
    </div>
  );
}

function Pregnancy({ patient, rdvs }) {
  return (
    <section className="two-columns">
      <div className="panel">
        <PatientDetails patient={patient} />
      </div>

      <div className="panel">
        <h3>Prochains rendez-vous</h3>

        {rdvs.length ? (
          rdvs.map((r) => <RdvRow key={r.id} r={r} />)
        ) : (
          <div className="empty-state">Aucun rendez-vous.</div>
        )}
      </div>
    </section>
  );
}

export default Pregnancy;