import {
  FiHome,
  FiUser,
  FiUsers,
  FiClipboard,
  FiCalendar,
  FiAlertTriangle,
  FiDatabase,
  FiHeart,
  FiFileText,
} from "react-icons/fi";

const menus = {
  patient: [
    { id: "dashboard", label: "Accueil", icon: <FiHome /> },
    { id: "profile", label: "Profil", icon: <FiUser /> },
    { id: "pregnancy", label: "Grossesse", icon: <FiHeart /> },
    { id: "appointments", label: "RDV", icon: <FiCalendar /> },
    { id: "notifications", label: "Notif", icon: <FiFileText /> },
  ],

  doctor: [
    { id: "dashboard", label: "Accueil", icon: <FiHome /> },
    { id: "patients", label: "Patientes", icon: <FiUsers /> },
    { id: "consultations", label: "Consult.", icon: <FiClipboard /> },
    { id: "appointments", label: "RDV", icon: <FiCalendar /> },
    { id: "alerts", label: "Alertes", icon: <FiAlertTriangle /> },
  ],

  midwife: [
    { id: "dashboard", label: "Accueil", icon: <FiHome /> },
    { id: "patients", label: "Patientes", icon: <FiUsers /> },
    { id: "consultations", label: "Consult.", icon: <FiClipboard /> },
    { id: "appointments", label: "RDV", icon: <FiCalendar /> },
    { id: "alerts", label: "Alertes", icon: <FiAlertTriangle /> },
  ],

  admin: [
    { id: "dashboard", label: "Accueil", icon: <FiHome /> },
    { id: "users", label: "Utilisateurs", icon: <FiUsers /> },
    { id: "logs", label: "Journal", icon: <FiFileText /> },
    { id: "sync", label: "Sync", icon: <FiDatabase /> },
  ],
};

function BottomNav({
  role,
  activePage,
  setActivePage,
}) {
  const items = menus[role] || menus.patient;

  return (
    <nav className="bottom-nav">

      {items.map((item) => (

        <button
          key={item.id}
          className={
            activePage === item.id
              ? "bottom-item active"
              : "bottom-item"
          }
          onClick={() => setActivePage(item.id)}
        >

          {item.icon}

          <span>{item.label}</span>

        </button>

      ))}

    </nav>
  );
}

export default BottomNav;