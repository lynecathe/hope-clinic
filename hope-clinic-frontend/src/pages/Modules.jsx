import { useEffect, useState } from "react";
import {
  FiCalendar,
  FiClipboard,
  FiSearch,
  FiUser,
  FiTrendingUp,
} from "react-icons/fi";

import SectionCard from "../components/SectionCard";
import StatCard from "../components/StatCard";
import { CONSULTATIONS } from "../data/demoData";

export function PatientList() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/patients")
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            "Impossible de récupérer les patientes."
          );
        }

        return response.json();
      })
      .then((data) => {
        setPatients(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const filteredPatients = patients.filter((patient) => {
    const searchValue = search.toLowerCase().trim();

    const fullName =
      `${patient.firstName || ""} ${
        patient.lastName || ""
      }`.toLowerCase();

    const trackingNumber =
      patient.trackingNumber?.toLowerCase() || "";

    const email = patient.email?.toLowerCase() || "";

    const phoneNumber =
      patient.phoneNumber?.toLowerCase() || "";

    return (
      fullName.includes(searchValue) ||
      trackingNumber.includes(searchValue) ||
      email.includes(searchValue) ||
      phoneNumber.includes(searchValue)
    );
  });

  // Affichage de la fiche d'une patiente
  if (selectedPatient) {
    return (
      <>
        <button
          type="button"
          onClick={() => setSelectedPatient(null)}
          style={{
            border: "none",
            background: "transparent",
            padding: 0,
            marginBottom: 20,
            cursor: "pointer",
            fontWeight: 700,
          }}
        >
          ← Retour aux patientes
        </button>

        <div className="page-title">
          <span>Dossier patiente</span>
          <h1>
            {selectedPatient.firstName}{" "}
            {selectedPatient.lastName}
          </h1>
        </div>

        <SectionCard title="Informations personnelles">
          <div className="feature-row">
            <FiUser />

            <div>
              <strong>Nom complet</strong>
              <span>
                {selectedPatient.firstName}{" "}
                {selectedPatient.lastName}
              </span>
            </div>
          </div>

          <div className="feature-row">
            <FiClipboard />

            <div>
              <strong>Numéro de suivi</strong>
              <span>
                {selectedPatient.trackingNumber ||
                  "Non renseigné"}
              </span>
            </div>
          </div>

          <div className="feature-row">
            <FiUser />

            <div>
              <strong>Adresse e-mail</strong>
              <span>
                {selectedPatient.email || "Non renseignée"}
              </span>
            </div>
          </div>

          <div className="feature-row">
            <FiUser />

            <div>
              <strong>Téléphone</strong>
              <span>
                {selectedPatient.phoneNumber ||
                  "Non renseigné"}
              </span>
            </div>
          </div>
        </SectionCard>
      </>
    );
  }

  // Affichage de la liste des patientes
  return (
    <>
      <div className="page-title">
        <span>Dossiers</span>
        <h1>Patientes</h1>
      </div>

      <div className="search-field">
        <FiSearch />

        <input
          type="search"
          placeholder="Rechercher par nom ou numéro de suivi"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <SectionCard>
        {loading && <p>Chargement des patientes...</p>}

        {error && <p>{error}</p>}

        {!loading &&
          !error &&
          filteredPatients.map((patient) => (
            <button
              type="button"
              className="patient-row"
              key={patient.id}
              onClick={() => setSelectedPatient(patient)}
              style={{
                width: "100%",
                border: "none",
                background: "transparent",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <div className="patient-avatar">
                <FiUser />
              </div>

              <div className="patient-row__body">
                <strong>
                  {patient.firstName} {patient.lastName}
                </strong>

                <span>
                  {patient.trackingNumber}
                  {patient.phoneNumber
                    ? ` · ${patient.phoneNumber}`
                    : ""}
                </span>
              </div>

              <em className="badge badge--ok">Active</em>
            </button>
          ))}

        {!loading &&
          !error &&
          filteredPatients.length === 0 && (
            <p>Aucune patiente trouvée.</p>
          )}
      </SectionCard>
    </>
  );
}
export function Appointments() {
  return (
    <>
      <div className="page-title">
        <span>Agenda</span>
        <h1>Rendez-vous</h1>
      </div>

      <SectionCard title="Aujourd'hui">
        <div className="timeline-item">
          <time>09:00</time>
          <div>
            <strong>HC-2026-0007</strong>
            <span>Consultation prénatale · Dr Mbuyi</span>
          </div>
        </div>

        <div className="timeline-item">
          <time>10:30</time>
          <div>
            <strong>HC-2026-0001</strong>
            <span>Suivi sage-femme · Nadège Ilunga</span>
          </div>
        </div>

        <div className="timeline-item">
          <time>14:00</time>
          <div>
            <strong>HC-2026-0012</strong>
            <span>Échographie</span>
          </div>
        </div>
      </SectionCard>
    </>
  );
}

export function Consultations() {
  return (
    <>
      <div className="page-title">
        <span>Historique</span>
        <h1>Consultations</h1>
      </div>

      <SectionCard>
        {CONSULTATIONS.map((c) => (
          <div className="consultation-row" key={c.id}>
            <div>
              <strong>{c.patient}</strong>
              <span>
                {c.type}
                <br />
                {c.date}
              </span>
            </div>

            <b>{c.amount} $</b>
          </div>
        ))}
      </SectionCard>
    </>
  );
}

export function Statistics() {
  return (
    <>
      <div className="page-title">
        <span>Analyse</span>
        <h1>Statistiques</h1>
      </div>

      <div className="quick-grid">
        <StatCard label="Revenus moyens / jour" value="286 $" />
        <StatCard label="Panier moyen" value="34 $" />
        <StatCard
          label="Taux de présence"
          value="89%"
          tone="success"
        />
        <StatCard
          label="Nouvelles patientes"
          value="31"
        />
      </div>

      <SectionCard title="Évolution des consultations">
        <div className="bar-chart">
          {[42, 55, 38, 72, 63, 88, 78].map((v, i) => (
            <div key={i}>
              <i style={{ height: `${v}%` }} />
              <span>{["L", "M", "M", "J", "V", "S", "D"][i]}</span>
            </div>
          ))}
        </div>
      </SectionCard>
    </>
  );
}

export function Pregnancy() {
  return (
    <>
      <div className="page-title">
        <span>Mon suivi</span>
        <h1>Ma grossesse</h1>
      </div>

      <section className="pregnancy-card">
        <div className="pregnancy-card__icon">♡</div>
        <span>Vous êtes à</span>
        <strong>24 semaines</strong>
        <p>
          Votre bébé mesure environ 30 cm et pèse près
          de 600 g.
        </p>
      </section>

      <SectionCard title="Repères">
        <div className="feature-row">
          <FiTrendingUp />
          <div>
            <strong>Prise de poids</strong>
            <span>Dans la courbe recommandée</span>
          </div>
        </div>

        <div className="feature-row">
          <FiClipboard />
          <div>
            <strong>Dernier contrôle</strong>
            <span>
              Tension 12/8 · Rythme fœtal 145 bpm
            </span>
          </div>
        </div>
      </SectionCard>
    </>
  );
}

export function Profile({ user }) {
  return (
    <div style={{ padding: 30 }}>
      <h1>PAGE PROFIL</h1>
      <p>{user.email}</p>
    </div>
  );
}