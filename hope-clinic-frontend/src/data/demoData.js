export const ROLE_CONFIG = {
  PATIENT: { label: "Patiente", homeTitle: "Mon suivi" },
  MIDWIFE: { label: "Sage-femme", homeTitle: "Suivi des patientes" },
  DOCTOR: { label: "Médecin", homeTitle: "Consultations" },
  SECRETARY: { label: "Secrétaire", homeTitle: "Accueil de la clinique" },
  ADMIN: { label: "Direction", homeTitle: "Pilotage de la clinique" },
};

export const DEMO_USERS = [
  { id: 1, email: "patient@hopeclinic.cd", password: "demo123", role: "PATIENT", trackingNumber: "HC-2026-0001", firstName: "Marie", lastName: "Kabongo" },
  { id: 2, email: "sagefemme@hopeclinic.cd", password: "demo123", role: "MIDWIFE", firstName: "Nadège", lastName: "Ilunga" },
  { id: 3, email: "medecin@hopeclinic.cd", password: "demo123", role: "DOCTOR", firstName: "Alain", lastName: "Mbuyi" },
  { id: 4, email: "secretaire@hopeclinic.cd", password: "demo123", role: "SECRETARY", firstName: "Esther", lastName: "Kanku" },
  { id: 5, email: "admin@hopeclinic.cd", password: "demo123", role: "ADMIN", firstName: "Direction", lastName: "Hope Clinic" },
];

export const PATIENTS = [
  { trackingNumber: "HC-2026-0001", term: "24 SA", nextVisit: "18 juillet · 10h30", status: "Suivi normal", phone: "+243 812 456 901" },
  { trackingNumber: "HC-2026-0007", term: "31 SA", nextVisit: "19 juillet · 09h00", status: "À surveiller", phone: "+243 815 420 117" },
  { trackingNumber: "HC-2026-0012", term: "18 SA", nextVisit: "20 juillet · 14h00", status: "Suivi normal", phone: "+243 998 551 009" },
  { trackingNumber: "HC-2026-0021", term: "37 SA", nextVisit: "Aujourd'hui · 15h30", status: "Prioritaire", phone: "+243 810 332 190" },
];

export const CONSULTATIONS = [
  { id: "C-1042", patient: "HC-2026-0007", type: "Consultation prénatale", professional: "Dr Mbuyi", amount: 35, date: "15 juillet 2026", status: "Terminée" },
  { id: "C-1041", patient: "HC-2026-0012", type: "Échographie", professional: "Dr Mbuyi", amount: 50, date: "15 juillet 2026", status: "Terminée" },
  { id: "C-1040", patient: "HC-2026-0021", type: "Suivi sage-femme", professional: "Nadège Ilunga", amount: 20, date: "14 juillet 2026", status: "Terminée" },
];
