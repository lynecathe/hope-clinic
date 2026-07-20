import AccueilDashboard from "./Accueil/Dashboard";
import SageFemmeDashboard from "./SageFemme/Dashboard";
import MedecinDashboard from "./Medecin/Dashboard";
import PatientDashboard from "./Patient/Dashboard";
import DirectionDashboard from "./Direction/Dashboard";

export default function Home({ user, onNavigate }) {
  switch (user.role) {
    case "ACCUEIL":
      return <AccueilDashboard onNavigate={onNavigate} />;

    case "SAGE_FEMME":
      return <SageFemmeDashboard onNavigate={onNavigate} />;

    case "MEDECIN":
      return <MedecinDashboard onNavigate={onNavigate} />;

    case "PATIENT":
      return (
        <PatientDashboard
          user={user}
          onNavigate={onNavigate}
        />
      );

    case "DIRECTION":
      return <DirectionDashboard onNavigate={onNavigate} />;

    default:
      return (
        <PatientDashboard
          user={user}
          onNavigate={onNavigate}
        />
      );
  }
}