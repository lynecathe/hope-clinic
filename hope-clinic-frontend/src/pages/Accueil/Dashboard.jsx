import {
  FiUserPlus,
  FiSearch,
  FiCalendar,
  FiUsers,
  FiClock,
  FiClipboard,
} from "react-icons/fi";

import "./AccueilDashboard.css";

export default function AccueilDashboard({ onNavigate }) {
  const statistics = [
    {
      label: "Patientes prévues",
      value: "18",
      icon: FiUsers,
    },
    {
      label: "Rendez-vous",
      value: "22",
      icon: FiCalendar,
    },
    {
      label: "Nouvelles inscriptions",
      value: "4",
      icon: FiUserPlus,
    },
  ];

  const actions = [
    {
      id: "registration",
      title: "Inscrire une patiente",
      description:
        "Créer son compte et générer automatiquement son numéro de suivi.",
      icon: FiUserPlus,
    },
    {
      id: "patients",
      title: "Rechercher une patiente",
      description:
        "Retrouver une patiente grâce à son numéro de suivi.",
      icon: FiSearch,
    },
    {
      id: "appointments",
      title: "Programmer un rendez-vous",
      description:
        "Créer et organiser les rendez-vous de la clinique.",
      icon: FiCalendar,
    },
    {
      id: "patients",
      title: "Liste des patientes",
      description:
        "Consulter les patientes enregistrées dans Hope Clinic.",
      icon: FiClipboard,
    },
  ];

  return (
    <section className="accueil-dashboard">
      <header className="accueil-dashboard__hero">
        <p className="accueil-dashboard__eyebrow">
          Espace Accueil
        </p>

        <h1>Bonjour 👋</h1>

        <p>
          Gérez les inscriptions, les rendez-vous et
          l’accueil des patientes.
        </p>
      </header>

      <section className="accueil-dashboard__section">
        <div className="accueil-dashboard__section-heading">
          <div>
            <p className="accueil-dashboard__eyebrow">
              Activité
            </p>
            <h2>Aujourd’hui</h2>
          </div>

          <div className="accueil-dashboard__heading-icon">
            <FiClock />
          </div>
        </div>

        <div className="accueil-dashboard__stats">
          {statistics.map(({ label, value, icon: Icon }) => (
            <article
              className="accueil-dashboard__stat-card"
              key={label}
            >
              <div className="accueil-dashboard__stat-icon">
                <Icon />
              </div>

              <div>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="accueil-dashboard__section">
        <div className="accueil-dashboard__section-heading">
          <div>
            <p className="accueil-dashboard__eyebrow">
              Gestion
            </p>
            <h2>Actions rapides</h2>
          </div>
        </div>

        <div className="accueil-dashboard__actions">
          {actions.map(
            ({
              id,
              title,
              description,
              icon: Icon,
            }) => (
              <button
                key={`${id}-${title}`}
                className="accueil-dashboard__action-card"
                type="button"
                onClick={() => onNavigate(id)}
              >
                <div className="accueil-dashboard__action-icon">
                  <Icon />
                </div>

                <div className="accueil-dashboard__action-content">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </button>
            )
          )}
        </div>
      </section>
    </section>
  );
}