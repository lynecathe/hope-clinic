import { FiCalendar } from "react-icons/fi";

function PatientAppointments({ rdvs }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h3>Mes rendez-vous</h3>
        <span className="tag">Lecture seule</span>
      </div>

      {rdvs.length ? (
        rdvs.map((r) => (
          <div className="appointment-row large-row" key={r.id}>
            <div className="appointment-icon">
              <FiCalendar />
            </div>

            <div>
              <b>{r.patient}</b>
              <span>
                {r.type} · {r.professional}
              </span>
            </div>

            <em>
              {r.date} · {r.time}
            </em>

            <b className="badge-ok">{r.status}</b>
          </div>
        ))
      ) : (
        <div className="empty-state">Aucun rendez-vous.</div>
      )}
    </section>
  );
}

export default PatientAppointments;