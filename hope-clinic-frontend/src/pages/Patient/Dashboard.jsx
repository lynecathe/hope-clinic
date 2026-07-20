import {
  FiCalendar,
  FiFileText,
  FiHeart,
  FiUser,
  FiHash,
} from "react-icons/fi";

export default function PatientDashboard({
  user,
  onNavigate,
}) {
  const actions = [
    {
      id: "appointments",
      title: "Mes rendez-vous",
      description:
        "Consulter mes prochains rendez-vous.",
      icon: FiCalendar,
    },
    {
      id: "consultations",
      title: "Mes consultations",
      description:
        "Voir l’historique de mes consultations.",
      icon: FiFileText,
    },
    {
      id: "pregnancy",
      title: "Mon suivi de grossesse",
      description:
        "Consulter les informations liées à ma grossesse.",
      icon: FiHeart,
    },
    {
      id: "profile",
      title: "Mon profil",
      description:
        "Consulter mes informations personnelles.",
      icon: FiUser,
    },
  ];

  return (
    <section className="role-dashboard">
      <header className="role-dashboard__header">
        <p className="eyebrow">
          Espace patiente
        </p>

        <h1>Mon espace Hope Clinic</h1>

        <p>
          Retrouvez vos informations médicales et vos
          rendez-vous.
        </p>
      </header>

      <article className="tracking-card">
        <div className="tracking-card__icon">
          <FiHash />
        </div>

        <div>
          <span>Numéro de suivi</span>

          <strong>
            {user?.trackingNumber ||
              "Numéro non disponible"}
          </strong>
        </div>
      </article>

      <div className="dashboard-grid">
        {actions.map(
          ({
            id,
            title,
            description,
            icon: Icon,
          }) => (
            <button
              key={id}
              className="dashboard-action-card"
              type="button"
              onClick={() => onNavigate(id)}
            >
              <div className="dashboard-action-card__icon">
                <Icon />
              </div>

              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </button>
          )
        )}
      </div>
    </section>
  );
}

