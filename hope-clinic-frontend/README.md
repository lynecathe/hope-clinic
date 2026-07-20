# Hope Clinic — interface mobile

Refonte du frontend existant selon le prototype HTML/CSS fourni par le client.

## Inclus

- rendu mobile-first fidèle à l'identité bleu pétrole Hope Clinic ;
- écran de lancement ;
- connexion via `POST /api/auth/login` ;
- cinq rôles : patiente, sage-femme, médecin, secrétaire et direction ;
- numéro de suivi affiché à la place du nom de la patiente ;
- inscription via `POST /api/auth/register/patient` ;
- dashboard spécifique pour chaque rôle ;
- dashboard direction : revenus, patientes, consultations et statistiques ;
- navigation mobile basse ;
- structure prête pour Capacitor après finalisation web.

## Installation

```powershell
npm install
copy .env.example .env
npm run dev
```

Pour tester immédiatement sans backend, garder `VITE_DEMO_MODE=true`.
Pour tester de bout en bout avec Spring Boot, mettre `VITE_DEMO_MODE=false`.

## Comptes de démonstration

Mot de passe : `demo123`

- patient@hopeclinic.cd
- sagefemme@hopeclinic.cd
- medecin@hopeclinic.cd
- secretaire@hopeclinic.cd
- admin@hopeclinic.cd

## Contrat backend attendu

### POST `/api/auth/login`

```json
{ "email": "patient@hopeclinic.cd", "password": "demo123" }
```

Réponse :

```json
{
  "id": 1,
  "email": "patient@hopeclinic.cd",
  "role": "PATIENT",
  "roleLabel": "Patiente",
  "trackingNumber": "HC-2026-0001",
  "firstName": "Marie",
  "lastName": "Kabongo"
}
```

### POST `/api/auth/register/patient`

La réponse doit contenir le `trackingNumber` généré par le backend.
