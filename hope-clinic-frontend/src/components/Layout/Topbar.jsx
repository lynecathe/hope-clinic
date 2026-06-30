import {
  FiMenu,
  FiUser,
  FiWifi,
  FiWifiOff,
  FiRefreshCcw,
} from "react-icons/fi";

const roleNames = {
  patient: "Patiente",
  doctor: "Médecin",
  midwife: "Sage-femme",
  admin: "Administrateur",
};

function Topbar({
  title,
  role,
  currentUser,
  offline,
  setOffline,
  onReset,
  onOpenMenu,
}) {
  return (
    <header className="topbar">
      <button
        className="hamb"
        onClick={onOpenMenu}
      >
        <FiMenu />
      </button>

      <div>
        <h2>{title}</h2>

        <p>
          {roleNames[role]} · {offline ? "hors-ligne" : "connecté"} · données
          locales dynamiques
        </p>
      </div>

      <div className="top-actions">
        <button
          className={`network ${offline ? "offline" : ""}`}
          onClick={() => setOffline(!offline)}
        >
          {offline ? <FiWifiOff /> : <FiWifi />}

          {offline ? "Hors ligne" : "En ligne"}
        </button>

        <button
          className="reset-btn"
          onClick={onReset}
        >
          <FiRefreshCcw />
          Reset
        </button>

        <div className="user-chip">
          <FiUser />

          {currentUser?.name
            ? currentUser.name.split(" ")[0]
            : currentUser?.firstName || "Utilisateur"}
        </div>
      </div>
    </header>
  );
}

export default Topbar;