import {
  FiHome,
  FiUser,
  FiUsers,
  FiClipboard,
  FiCalendar,
  FiAlertTriangle,
  FiDatabase,
  FiLogOut,
  FiHeart,
  FiFileText,
} from "react-icons/fi";

const menus = {
  patient: [
    { id: "dashboard", label: "Tableau de bord", icon: <FiHome /> },
    { id: "profile", label: "Mon profil", icon: <FiUser /> },
    { id: "pregnancy", label: "Ma grossesse", icon: <FiHeart /> },
    { id: "appointments", label: "Mes rendez-vous", icon: <FiCalendar /> },
    { id: "notifications", label: "Notifications", icon: <FiFileText /> },
    { id: "sync", label: "Synchronisation", icon: <FiDatabase /> },
  ],
  doctor: [
    { id: "dashboard", label: "Dashboard", icon: <FiHome /> },
    { id: "patients", label: "Patientes", icon: <FiUsers /> },
    { id: "consultations", label: "Consultations", icon: <FiClipboard /> },
    { id: "appointments", label: "Rendez-vous", icon: <FiCalendar /> },
    { id: "alerts", label: "Alertes", icon: <FiAlertTriangle /> },
    { id: "logs", label: "Journal", icon: <FiFileText /> },
    { id: "sync", label: "Synchronisation", icon: <FiDatabase /> },
  ],
  midwife: [
    { id: "dashboard", label: "Dashboard", icon: <FiHome /> },
    { id: "patients", label: "Patientes", icon: <FiUsers /> },
    { id: "consultations", label: "Consultations", icon: <FiClipboard /> },
    { id: "appointments", label: "Rendez-vous", icon: <FiCalendar /> },
    { id: "alerts", label: "Alertes", icon: <FiAlertTriangle /> },
    { id: "sync", label: "Synchronisation", icon: <FiDatabase /> },
  ],
  admin: [
    { id: "dashboard", label: "Dashboard", icon: <FiHome /> },
    { id: "users", label: "Utilisateurs", icon: <FiUsers /> },
    { id: "logs", label: "Journal", icon: <FiFileText /> },
    { id: "sync", label: "Synchronisation", icon: <FiDatabase /> },
  ],
};

const roleNames = {
  patient: "Patiente",
  doctor: "Médecin",
  midwife: "Sage-femme",
  admin: "Administrateur",
};

function Sidebar({
  role,
  activePage,
  setActivePage,
  onLogout,
  open,
  closeMenu,
}) {
  const menu = menus[role] || menus.patient;

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div>
        <div className="brand">
          <div className="brand-icon">HC</div>

          <div>
            <h1>Hope Clinic</h1>
            <p>{roleNames[role]}</p>
          </div>
        </div>

        <nav className="menu">
          {menu.map((item) => (
            <button
              key={item.id}
              className={activePage === item.id ? "active" : ""}
              onClick={() => {
                setActivePage(item.id);
                closeMenu?.();
              }}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <button className="logout" onClick={onLogout}>
        <FiLogOut />
        Déconnexion
      </button>
    </aside>
  );
}

export default Sidebar;