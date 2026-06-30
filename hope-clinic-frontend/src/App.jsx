import { useEffect, useState } from "react";
import {
  FiUser,
  FiUsers,
  FiHeart,
  FiCalendar,
  FiClipboard,
  FiAlertTriangle,
  FiDatabase,
  FiFileText,
  FiWifi,
  FiWifiOff,
  FiPlus,
  FiSearch,
  FiActivity,
  FiCheckCircle,
} from "react-icons/fi";

import "./App.css";
import Layout from "./components/Layout/Layout";
import AuthPage from "./pages/Auth/AuthPage";
import PatientDashboard from "./pages/Patient/Dashboard";
import DoctorDashboard from "./pages/Doctor/Dashboard";
import MidwifeDashboard from "./pages/Midwife/Dashboard";
import AdminDashboard from "./pages/Admin/Dashboard";
import PatientProfile from "./pages/Patient/Profile";
import Pregnancy from "./pages/Patient/Pregnancy";
import PatientAppointments from "./pages/Patient/Appointments";
import PatientNotifications from "./pages/Patient/Notifications";
const seedPatients = [
  {
    id: "HC-0001",
    firstName: "Marie",
    lastName: "Kabongo",
    name: "Marie Kabongo",
    email: "marie@hope.cd",
    age: 28,
    phone: "+243 812 456 901",
    city: "Kinshasa",
    address: "Kinshasa",
    height: 168,
    weight: 71,
    bloodGroup: "O+",
    ddr: "2025-12-20",
    dpa: "2026-09-26",
    weeks: 26,
    pregnancies: 1,
    births: 0,
    miscarriages: 0,
    cesareans: 0,
    emergencyContact: "Patrick Kabongo",
    history: "Hypertension familiale",
    bloodPressure: "12/8",
    fetalHeartRate: "145 bpm",
    risk: "low",
    status: "Suivi normal",
    profileCompleted: true,
    lastConsultation: "12 juin 2026",
  },
];

const seedAppointments = [
  {
    id: "RDV-001",
    patientId: "HC-0001",
    patient: "Marie Kabongo",
    type: "Consultation prénatale",
    date: "2026-06-19",
    time: "10:30",
    professional: "Sage-femme Nadège",
    status: "Planifié",
  },
];

const labels = {
  dashboard: "Tableau de bord",
  profile: "Mon profil",
  pregnancy: "Ma grossesse",
  patients: "Patientes",
  consultations: "Consultations",
  appointments: "Rendez-vous",
  alerts: "Alertes",
  notifications: "Notifications",
  users: "Utilisateurs",
  logs: "Journal",
  sync: "Offline & Sync",
};

function get(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function weeks(ddr) {
  return ddr
    ? Math.max(0, Math.floor((Date.now() - new Date(ddr)) / (1000 * 60 * 60 * 24 * 7)))
    : 0;
}

function risk(bp, sign) {
  if (sign === "high") return "high";
  if (sign === "medium") return "medium";
  const systolic = parseInt(String(bp).split("/")[0], 10);
  return systolic >= 14 ? "high" : "low";
}

function toLayoutRole(role) {
  if (role === "Patiente") return "patient";
  if (role === "Médecin") return "doctor";
  if (role === "Sage-femme") return "midwife";
  if (role === "Administrateur") return "admin";
  return "patient";
}

export default function App() {
  const [auth, setAuth] = useState(() => get("hc_auth", null));
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("Patiente");
  const [page, setPage] = useState("dashboard");
  const [patients, setPatients] = useState(() => get("hc_patients", seedPatients));
  const [rdvs, setRdvs] = useState(() => get("hc_rdvs", seedAppointments));
  const [cons, setCons] = useState(() => get("hc_cons", []));
  const [logs, setLogs] = useState(() => get("hc_logs", ["Application initialisée"]));
  const [queue, setQueue] = useState(() => get("hc_queue", []));
  const [offline, setOffline] = useState(false);
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("HC-0001");

  useEffect(() => localStorage.setItem("hc_auth", JSON.stringify(auth)), [auth]);
  useEffect(() => localStorage.setItem("hc_patients", JSON.stringify(patients)), [patients]);
  useEffect(() => localStorage.setItem("hc_rdvs", JSON.stringify(rdvs)), [rdvs]);
  useEffect(() => localStorage.setItem("hc_cons", JSON.stringify(cons)), [cons]);
  useEffect(() => localStorage.setItem("hc_logs", JSON.stringify(logs)), [logs]);
  useEffect(() => localStorage.setItem("hc_queue", JSON.stringify(queue)), [queue]);

  const activeRole = auth?.role || role;
  const layoutRole = toLayoutRole(activeRole);
  const patient = activeRole === "Patiente"
    ? patients.find((p) => p.email === auth?.email) || patients[0]
    : patients.find((p) => p.id === selected) || patients[0];
  const filtered = patients.filter((p) => `${p.name}${p.email}${p.phone}${p.id}`.toLowerCase().includes(search.toLowerCase()));
  const alertPatients = patients.filter((p) => p.risk !== "low");

  const say = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  };
  const log = (message) => setLogs((old) => [`${message} · ${new Date().toLocaleString("fr-FR")}`, ...old]);
  const q = (type, label) => offline && setQueue((old) => [{ id: crypto.randomUUID(), type, label, date: new Date().toLocaleString("fr-FR") }, ...old]);

  function submitAuth(fd) {
    const email = fd.get("email");
    const selectedRole = fd.get("role");
    const name = fd.get("name") || "Catherine Ngango";
    if (mode === "register" && selectedRole === "Patiente" && !patients.some((p) => p.email === email)) {
      const [first, ...rest] = name.split(" ");
      const last = rest.join(" ") || "Patiente";
      const newPatient = {
        id: `HC-${String(patients.length + 1).padStart(4, "0")}`,
        firstName: first,
        lastName: last,
        name: `${first} ${last}`,
        email,
        age: "",
        phone: "",
        city: "",
        address: "",
        height: "",
        weight: "",
        bloodGroup: "",
        ddr: "",
        dpa: "",
        weeks: 0,
        pregnancies: 0,
        births: 0,
        miscarriages: 0,
        cesareans: 0,
        emergencyContact: "",
        history: "",
        bloodPressure: "Non renseignée",
        fetalHeartRate: "Non renseigné",
        risk: "low",
        status: "Profil incomplet",
        profileCompleted: false,
        lastConsultation: "Aucune",
      };
      setPatients([newPatient, ...patients]);
      setSelected(newPatient.id);
    }
    setAuth({ email, role: selectedRole, name });
    setPage(selectedRole === "Patiente" && mode === "register" ? "profile" : "dashboard");
    log((mode === "register" ? "Inscription " : "Connexion ") + selectedRole);
    say("Bienvenue " + name);
  }

  function saveProfile(fd, id = patient.id) {
    const ddr = fd.get("ddr");
    setPatients((old) => old.map((p) => p.id === id ? {
      ...p,
      firstName: fd.get("firstName"),
      lastName: fd.get("lastName"),
      name: `${fd.get("firstName")} ${fd.get("lastName")}`,
      age: fd.get("age"),
      phone: fd.get("phone"),
      city: fd.get("city"),
      address: fd.get("address"),
      bloodGroup: fd.get("bloodGroup"),
      height: +fd.get("height"),
      weight: +fd.get("weight"),
      ddr,
      dpa: fd.get("dpa"),
      weeks: weeks(ddr),
      pregnancies: fd.get("pregnancies"),
      births: fd.get("births"),
      miscarriages: fd.get("miscarriages"),
      cesareans: fd.get("cesareans"),
      emergencyContact: fd.get("emergencyContact"),
      history: fd.get("history"),
      profileCompleted: true,
      status: p.risk === "high" ? "Urgence" : p.risk === "medium" ? "À surveiller" : "Suivi normal",
    } : p));
    q("patient", "Modification profil");
    log("Profil patiente modifié");
    say("Profil sauvegardé");
  }

  function addPatient(fd) {
    const first = fd.get("firstName");
    const last = fd.get("lastName");
    const phone = fd.get("phone");
    if (patients.some((p) => p.firstName.toLowerCase() === first.toLowerCase() && p.lastName.toLowerCase() === last.toLowerCase() && p.phone === phone)) return say("CE-02 : patiente déjà existante");
    const ddr = fd.get("ddr");
    const newPatient = {
      id: `HC-${String(patients.length + 1).padStart(4, "0")}`,
      firstName: first,
      lastName: last,
      name: `${first} ${last}`,
      email: fd.get("email"),
      age: fd.get("age"),
      phone,
      city: fd.get("city"),
      address: fd.get("address"),
      height: fd.get("height"),
      weight: fd.get("weight"),
      bloodGroup: fd.get("bloodGroup"),
      ddr,
      dpa: fd.get("dpa"),
      weeks: weeks(ddr),
      pregnancies: fd.get("pregnancies"),
      births: fd.get("births"),
      miscarriages: fd.get("miscarriages"),
      cesareans: fd.get("cesareans"),
      emergencyContact: fd.get("emergencyContact"),
      history: fd.get("history"),
      bloodPressure: "Non renseignée",
      fetalHeartRate: "Non renseigné",
      risk: "low",
      status: "Suivi normal",
      profileCompleted: true,
      lastConsultation: "Aucune",
    };
    setPatients([newPatient, ...patients]);
    setSelected(newPatient.id);
    setModal("");
    q("patient", "Création " + newPatient.name);
    log("Fiche créée " + newPatient.name);
    say(offline ? "CE-03 : sauvegardé localement" : "Fiche créée");
  }

  function addConsult(fd) {
    const bp = fd.get("bloodPressure");
    const r = risk(bp, fd.get("dangerSigns"));
    const consultation = {
      id: `CONS-${String(cons.length + 1).padStart(3, "0")}`,
      patientId: patient.id,
      patient: patient.name,
      date: new Date().toISOString().slice(0, 10),
      weight: fd.get("weight"),
      bloodPressure: bp,
      uterineHeight: fd.get("uterineHeight"),
      fetalHeartRate: fd.get("fetalHeartRate"),
      observations: fd.get("observations"),
      treatment: fd.get("treatment"),
      offline,
    };
    setCons([consultation, ...cons]);
    setPatients((old) => old.map((p) => p.id === patient.id ? { ...p, weight: fd.get("weight"), bloodPressure: bp, fetalHeartRate: fd.get("fetalHeartRate"), lastConsultation: consultation.date, risk: r, status: r === "high" ? "Urgence" : r === "medium" ? "À surveiller" : "Suivi normal" } : p));
    q("consultation", "Consultation " + patient.name);
    log("Consultation ajoutée " + patient.name);
    say(offline ? "CE-03 : consultation locale" : "Consultation enregistrée");
  }

  function addRdv(fd) {
    const date = fd.get("date");
    const time = fd.get("time");
    const professional = fd.get("professional");
    if (rdvs.some((r) => r.date === date && r.time === time && r.professional === professional)) return say("CE-06 : créneau déjà occupé");
    const p = patients.find((x) => x.name === fd.get("patient"));
    const rdv = { id: `RDV-${String(rdvs.length + 1).padStart(3, "0")}`, patientId: p?.id, patient: fd.get("patient"), type: fd.get("type"), date, time, professional, status: fd.get("status") };
    setRdvs([rdv, ...rdvs]);
    setModal("");
    q("rdv", "RDV " + rdv.patient);
    log("RDV créé " + rdv.patient);
    say("Rendez-vous créé");
  }

  function reset() {
    ["hc_auth", "hc_patients", "hc_rdvs", "hc_cons", "hc_logs", "hc_queue"].forEach((key) => localStorage.removeItem(key));
    location.reload();
  }

  if (!auth) {
    return <AuthPage mode={mode} setMode={setMode} role={role} setRole={setRole} onSubmit={submitAuth} />;
  }

  return (
    <>
      {toast && <div className="toast">{toast}</div>}
      <Layout role={layoutRole} title={labels[page]} activePage={page} setActivePage={setPage} currentUser={auth} offline={offline} setOffline={setOffline} onLogout={() => setAuth(null)} onReset={reset}>
        {offline && <div className="offline-banner"><FiWifiOff />Les actions seront conservées localement puis synchronisées.</div>}
        {activeRole === "Patiente" && patient && !patient.profileCompleted && page !== "profile" && <div className="warning"><FiAlertTriangle />Profil médical incomplet.<button onClick={() => setPage("profile")}>Compléter</button></div>}
        {page === "dashboard" && activeRole === "Patiente" && (
  <PatientDashboard
    patient={patient}
    rdvs={rdvs}
    setPage={setPage}
  />
)}

{page === "dashboard" && activeRole === "Médecin" && (
  <DoctorDashboard
    patients={patients}
    rdvs={rdvs}
    cons={cons}
    queue={queue}
    setModal={setModal}
  />
)}

{page === "dashboard" && activeRole === "Sage-femme" && (
  <MidwifeDashboard
    patients={patients}
    rdvs={rdvs}
    cons={cons}
    queue={queue}
    setModal={setModal}
  />
)}
{page === "dashboard" && activeRole === "Administrateur" && (
  <AdminDashboard
    patients={patients}
    queue={queue}
    cons={cons}
    logs={logs}
  />
)}

{page === "dashboard" &&
  activeRole !== "Patiente" &&
  activeRole !== "Médecin" &&
  activeRole !== "Sage-femme" && 
  activeRole!=="Administrateur"&&(
    <Dashboard
      role={activeRole}
      patient={patient}
      patients={patients}
      rdvs={rdvs}
      cons={cons}
      queue={queue}
      setPage={setPage}
      setModal={setModal}
    />
)}
        {page === "profile" && <PatientProfile patient={patient} onSubmit={saveProfile} />}
        {page === "pregnancy" && <Pregnancy patient={patient} rdvs={rdvs.filter((r) => r.patientId === patient?.id)} />}
        {page === "patients" && <Patients patients={filtered} search={search} setSearch={setSearch} selected={selected} setSelected={setSelected} cons={cons} setModal={setModal} />}
        {page === "consultations" && <Consultations patient={patient} cons={cons.filter((c) => c.patientId === patient?.id)} onSubmit={addConsult} offline={offline} />}
        {page === "appointments" && activeRole === "Patiente" && (
  <PatientAppointments
    rdvs={rdvs.filter((r) => r.patientId === patient?.id)}
  />
)}

{page === "appointments" && activeRole !== "Patiente" && (
  <Appointments
    rdvs={rdvs}
    readOnly={false}
    setModal={setModal}
    update={(id, status) =>
      setRdvs((old) =>
        old.map((r) =>
          r.id === id ? { ...r, status } : r
        )
      )
    }
  />
)}
        {page === "alerts" && <Alerts patients={alertPatients} />}
        {page === "notifications" && activeRole === "Patiente" && (
  <PatientNotifications
    rdvs={rdvs.filter((r) => r.patientId === patient?.id)}
  />
)}
        {page === "users" && <Users />}
        {page === "logs" && <Logs logs={logs} />}
        {page === "sync" && <Sync offline={offline} queue={queue} sync={() => { if (offline) say("CE-04 : connexion indisponible"); else { setQueue([]); log("Synchronisation terminée"); say("Synchronisé"); } }} />}
        {modal === "patient" && <Modal title="Créer une fiche patiente" close={() => setModal("")}><PatientForm onSubmit={addPatient} /></Modal>}
        {modal === "rdv" && <Modal title="Créer un rendez-vous" close={() => setModal("")}><RdvForm patients={patients} onSubmit={addRdv} /></Modal>}
      </Layout>
    </>
  );
}
function Patients({ patients, search, setSearch, selected, setSelected, cons, setModal }) { const p = patients.find((x) => x.id === selected) || patients[0]; const history = cons.filter((c) => c.patientId === p?.id); return <section className="two-columns"><div className="panel"><div className="panel-header"><h3>Liste des patientes</h3><button onClick={() => setModal("patient")}>+ Nouvelle</button></div><div className="search"><FiSearch /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nom, téléphone, dossier..." /></div>{patients.map((x) => <button className={`patient-card ${x.id === p?.id ? "selected" : ""}`} key={x.id} onClick={() => setSelected(x.id)}><div className={`avatar ${x.risk}`}>{x.firstName[0]}</div><div><b>{x.name}</b><span>{x.id} · {x.weeks} SA · {x.phone || "tél. manquant"}</span></div><em className={x.risk}>{x.status}</em></button>)}</div><div className="panel">{p && <PatientDetails patient={p} />}<h3>Historique consultations</h3>{history.length ? history.map((c) => <History c={c} key={c.id} />) : <div className="empty-state">Aucune consultation.</div>}</div></section>; }
function PatientDetails({ patient }) { return <><div className="patient-heading"><div className={`avatar large ${patient.risk}`}>{patient.firstName[0]}</div><div><h3>{patient.name}</h3><p>{patient.id} · {patient.city || "Ville manquante"}</p></div></div><div className="info-grid"><Info l="Email" v={patient.email || "Non renseigné"} /><Info l="Téléphone" v={patient.phone || "Non renseigné"} /><Info l="Grossesse" v={`${patient.weeks || 0} semaines`} /><Info l="Poids" v={patient.weight || "—"} /><Info l="Tension" v={patient.bloodPressure} /><Info l="Antécédents" v={patient.history || "Non renseignés"} /></div><div className={`medical-status ${patient.risk}`}><FiAlertTriangle /><div><b>{patient.status}</b><span>Dossier suivi selon les règles Hope Clinic.</span></div></div></>; }
function Info({ l, v }) { return <div className="info"><span>{l}</span><b>{v}</b></div>; }
function Consultations({ patient, cons, onSubmit, offline }) { return <section className="two-columns"><form className="panel" onSubmit={(e) => { e.preventDefault(); onSubmit(new FormData(e.currentTarget)); e.currentTarget.reset(); }}><div className="panel-header"><h3>Nouvelle consultation</h3><span className="tag">{offline ? "Locale" : "Connectée"}</span></div><div className="form-grid"><label>Patiente<input value={patient?.name || ""} readOnly /></label><label>Poids<input name="weight" required placeholder="68 kg" /></label><label>Tension<input name="bloodPressure" required placeholder="12/8 ou 15/10" /></label><label>Taille utérine<input name="uterineHeight" placeholder="28 cm" /></label><label>Battements fœtaux<input name="fetalHeartRate" placeholder="145 bpm" /></label><label>Signe d’alerte<select name="dangerSigns"><option value="none">Aucun</option><option value="medium">À surveiller</option><option value="high">Urgence</option></select></label></div><label className="full-field">Observations<textarea name="observations" required /></label><label className="full-field">Traitement<textarea name="treatment" /></label><div className="form-actions"><button>{offline ? "Enregistrer localement" : "Valider"}</button></div></form><div className="panel"><h3>Historique récent</h3>{cons.length ? cons.map((c) => <History c={c} key={c.id} />) : <div className="empty-state">Aucune consultation.</div>}</div></section>; }
function History({ c }) { return <div className="history-card"><b>{c.date} {c.offline ? "· hors-ligne" : ""}</b><span>{c.weight} · {c.bloodPressure} · {c.fetalHeartRate}</span><p>{c.observations}</p></div>; }
function Appointments({ rdvs, setModal, update, readOnly }) { return <section className="panel"><div className="panel-header"><h3>Rendez-vous</h3>{!readOnly && <button onClick={() => setModal("rdv")}>+ Créer</button>}</div>{rdvs.length ? rdvs.map((r) => <div className="appointment-row large-row" key={r.id}><RdvRow r={r} />{readOnly ? <b className="badge-ok">{r.status}</b> : <select className="status-select" value={r.status} onChange={(e) => update(r.id, e.target.value)}><option>Planifié</option><option>Confirmé</option><option>Réalisé</option><option>Annulé</option><option>Absente</option></select>}</div>) : <div className="empty-state">Aucun rendez-vous.</div>}</section>; }
function RdvRow({ r }) { return <><div className="appointment-icon"><FiCalendar /></div><div><b>{r.patient}</b><span>{r.type} · {r.professional}</span></div><em>{r.date} · {r.time}</em></>; }
function Alerts({ patients }) { return <section className="panel"><h3>Alertes médicales</h3>{patients.length ? patients.map((p) => <div className={`alert-line ${p.risk}`} key={p.id}><FiAlertTriangle /><div><b>{p.name}</b><span>{p.status} · tension {p.bloodPressure}</span></div><button>Ajouter note</button></div>) : <div className="empty-state">Aucune alerte active.</div>}</section>; }
function Notifications({ rdvs }) { return <section className="panel"><h3>Notifications</h3>{rdvs.map((r) => <div className="notification-card" key={r.id}><FiCalendar />Rappel : {r.type} le {r.date} à {r.time}</div>)}<div className="notification-card"><FiWifiOff />Vos données principales restent disponibles hors-ligne.</div></section>; }
function Users() { return <section className="panel"><h3>Utilisateurs</h3>{["Patiente", "Médecin", "Sage-femme", "Administrateur"].map((r) => <div className="user-row" key={r}><FiUser /><div><b>{r}</b><span>Rôle actif dans Hope Clinic</span></div><b>Actif</b></div>)}</section>; }
function Logs({ logs }) { return <section className="panel"><h3>Journal d’activité</h3>{logs.map((l, i) => <div className="timeline-item" key={i}><span></span><div><b>{l}</b><p>Traçabilité RG-LOG-01</p></div></div>)}</section>; }
function Sync({ offline, queue, sync }) { return <section className="sync-grid"><div className="panel"><h3>État réseau</h3><div className={`sync-status ${offline ? "offline" : "online"}`}>{offline ? <FiWifiOff /> : <FiWifi />}<b>{offline ? "Hors-ligne" : "En ligne"}</b><span>{offline ? "Stockage local actif." : "Synchronisation possible."}</span></div></div><div className="panel"><div className="panel-header"><h3>File de synchronisation</h3><button onClick={sync}>Synchroniser</button></div>{queue.length ? queue.map((i) => <div className="sync-item" key={i.id}><b>{i.label}</b><span>{i.type} · {i.date}</span></div>) : <div className="empty-state">Aucune donnée en attente.</div>}</div></section>; }
function Modal({ title, children, close }) { return <div className="modal-backdrop"><div className="modal-card"><div className="modal-header"><h3>{title}</h3><button onClick={close}>×</button></div>{children}</div></div>; }
function PatientForm({ onSubmit }) { const fields = ["firstName:Prénom", "lastName:Nom", "email:Email", "age:Âge", "phone:Téléphone", "address:Adresse", "city:Ville", "bloodGroup:Groupe sanguin", "height:Taille", "weight:Poids", "ddr:DDR", "dpa:DPA", "pregnancies:Grossesses", "births:Accouchements", "miscarriages:Fausses couches", "cesareans:Césariennes", "emergencyContact:Contact urgence"]; return <form onSubmit={(e) => { e.preventDefault(); onSubmit(new FormData(e.currentTarget)); }}><div className="form-grid">{fields.map((x) => { const [key, label] = x.split(":"); const type = ["age", "height", "weight", "pregnancies", "births", "miscarriages", "cesareans"].includes(key) ? "number" : key === "email" ? "email" : key === "ddr" || key === "dpa" ? "date" : "text"; return <label key={key}>{label}<input name={key} type={type} required={["firstName", "lastName", "phone"].includes(key)} /></label>; })}</div><label className="full-field">Antécédents<textarea name="history" /></label><div className="form-actions"><button>Créer la fiche</button></div></form>; }
function RdvForm({ patients, onSubmit }) { return <form onSubmit={(e) => { e.preventDefault(); onSubmit(new FormData(e.currentTarget)); }}><div className="form-grid"><label>Patiente<select name="patient">{patients.map((p) => <option key={p.id}>{p.name}</option>)}</select></label><label>Type<input name="type" required placeholder="Consultation prénatale" /></label><label>Date<input name="date" type="date" required /></label><label>Heure<input name="time" type="time" required /></label><label>Professionnel<input name="professional" required /></label><label>Statut<select name="status"><option>Planifié</option><option>Confirmé</option><option>Réalisé</option><option>Annulé</option><option>Absente</option></select></label></div><div className="form-actions"><button>Créer le rendez-vous</button></div></form>; }
