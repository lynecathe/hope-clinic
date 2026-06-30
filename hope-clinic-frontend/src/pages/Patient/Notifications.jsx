import { FiCalendar, FiWifiOff } from "react-icons/fi";

function PatientNotifications({ rdvs }) {
  return (
    <section className="panel">
      <h3>Notifications</h3>

      {rdvs.map((r) => (
        <div className="notification-card" key={r.id}>
          <FiCalendar />
          Rappel : {r.type} le {r.date} à {r.time}
        </div>
      ))}

      <div className="notification-card">
        <FiWifiOff />
        Vos données principales restent disponibles hors-ligne.
      </div>
    </section>
  );
}

export default PatientNotifications;