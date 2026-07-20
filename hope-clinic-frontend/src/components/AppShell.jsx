import {
  FiBell,
  FiHome,
  FiUsers,
  FiCalendar,
  FiClipboard,
  FiBarChart2,
  FiUser,
  FiLogOut,
  FiSettings,
  FiPlusCircle,
} from "react-icons/fi";

import Brand from "./Brand";

const menus = {
  PATIENT: [
    ["home", "Accueil", FiHome],
    ["pregnancy", "Grossesse", FiPlusCircle],
    ["appointments", "Rendez-vous", FiCalendar],
    ["profile", "Profil", FiUser],
  ],

  SAGE_FEMME: [
    ["home", "Accueil", FiHome],
    ["patients", "Patientes", FiUsers],
    ["consultations", "Consultations", FiClipboard],
    ["appointments", "Agenda", FiCalendar],
  ],

  MEDECIN: [
    ["home", "Accueil", FiHome],
    ["patients", "Patientes", FiUsers],
    ["consultations", "Consultations", FiClipboard],
    ["appointments", "Agenda", FiCalendar],
  ],

  ACCUEIL: [
    ["home", "Accueil", FiHome],
    ["patients", "Patientes", FiUsers],
    ["appointments", "Rendez-vous", FiCalendar],
    ["management", "Profile", FiSettings],
  ],

  DIRECTION: [
    ["home", "Accueil", FiHome],
    ["consultations", "Consultations", FiClipboard],
    ["statistics", "Statistiques", FiBarChart2],
    ["profile", "Compte", FiUser],
  ],
};

export default function AppShell({
  user,
  activePage,
  onNavigate,
  onLogout,
  children,
}) {
  const menu = menus[user.role] || menus.PATIENT;

  const identity =
    user.role === "PATIENT"
      ? user.trackingNumber
      : user.roleLabel || user.role;

  return (
    <div className="phone-shell">
      <header className="app-header">
        <Brand compact />

        <div className="app-header__actions">
          <button
            type="button"
            className="circle-button"
            aria-label="Notifications"
          >
            <FiBell />
          </button>

          <button
            type="button"
            className="circle-button"
            onClick={onLogout}
            aria-label="Déconnexion"
          >
            <FiLogOut />
          </button>
        </div>
      </header>

      <div className="identity-strip">
        <span>Espace sécurisé</span>
        <strong>{identity}</strong>
      </div>

      <main className="app-main">{children}</main>

      <nav className="bottom-nav" aria-label="Navigation principale">
        {menu.map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            className={
              activePage === id
                ? "bottom-nav__item is-active"
                : "bottom-nav__item"
            }
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

