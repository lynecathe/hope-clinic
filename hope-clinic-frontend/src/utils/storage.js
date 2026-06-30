// Clés utilisées dans le localStorage
export const STORAGE_KEYS = {
  USERS: "hopeclinic_users",
  PATIENTS: "hopeclinic_patients",
  SESSION: "hopeclinic_session",
  CONSULTATIONS: "hopeclinic_consultations",
  APPOINTMENTS: "hopeclinic_appointments",
  PREGNANCIES: "hopeclinic_pregnancies",
  ALERTS: "hopeclinic_alerts",
};

// Lire une donnée
export const getStorage = (key, defaultValue = null) => {
  try {
    const data = localStorage.getItem(key);

    if (!data) {
      return defaultValue;
    }

    return JSON.parse(data);
  } catch (error) {
    console.error("Erreur lecture localStorage :", error);
    return defaultValue;
  }
};

// Sauvegarder une donnée
export const setStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Erreur sauvegarde localStorage :", error);
  }
};

// Supprimer une donnée
export const removeStorage = (key) => {
  localStorage.removeItem(key);
};

// Tout vider
export const clearStorage = () => {
  localStorage.clear();
};