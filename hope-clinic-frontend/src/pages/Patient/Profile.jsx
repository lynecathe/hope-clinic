function PatientProfile({ patient, onSubmit }) {
  return (
    <form
      className="panel profile-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(new FormData(e.currentTarget));
      }}
    >
      <div className="panel-header">
        <h3>Mon dossier médical</h3>

        <span className="tag">
          {patient.profileCompleted ? "Complet" : "À compléter"}
        </span>
      </div>

      <h4>Informations personnelles</h4>

      <div className="form-grid">
        {[
          "firstName:Prénom",
          "lastName:Nom",
          "age:Âge",
          "phone:Téléphone",
          "address:Adresse",
          "city:Ville",
          "bloodGroup:Groupe sanguin",
          "emergencyContact:Contact d'urgence",
        ].map((item) => {
          const [key, label] = item.split(":");

          return (
            <label key={key}>
              {label}

              <input
                name={key}
                defaultValue={patient[key]}
                required={[
                  "firstName",
                  "lastName",
                  "age",
                  "phone",
                ].includes(key)}
              />
            </label>
          );
        })}
      </div>

      <h4>Informations sur la grossesse</h4>

      <div className="form-grid">
        <label>
          DDR
          <input
            type="date"
            name="ddr"
            defaultValue={patient.ddr}
          />
        </label>

        <label>
          DPA
          <input
            type="date"
            name="dpa"
            defaultValue={patient.dpa}
          />
        </label>

        <label>
          Nombre de grossesses
          <input
            type="number"
            name="pregnancies"
            defaultValue={patient.pregnancies}
          />
        </label>

        <label>
          Accouchements
          <input
            type="number"
            name="births"
            defaultValue={patient.births}
          />
        </label>

        <label>
          Fausses couches
          <input
            type="number"
            name="miscarriages"
            defaultValue={patient.miscarriages}
          />
        </label>

        <label>
          Césariennes
          <input
            type="number"
            name="cesareans"
            defaultValue={patient.cesareans}
          />
        </label>
      </div>

      <h4>Constantes</h4>

      <div className="form-grid">
        <label>
          Taille (cm)
          <input
            type="number"
            name="height"
            defaultValue={patient.height}
          />
        </label>

        <label>
          Poids (kg)
          <input
            type="number"
            name="weight"
            defaultValue={patient.weight}
          />
        </label>
      </div>

      <label className="full-field">
        Antécédents médicaux

        <textarea
          name="history"
          defaultValue={patient.history}
        />
      </label>

      <div className="form-actions">
        <button>
          Enregistrer les modifications
        </button>
      </div>
    </form>
  );
}

export default PatientProfile;