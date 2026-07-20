import { useState } from "react";
import Brand from "../components/Brand";

const initial = { firstName: "", lastName: "", email: "", phoneNumber: "", password: "" };
export default function Register({ onSubmit, onBack }) {
  const [form, setForm] = useState(initial);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setError("");
    try { const response = await onSubmit(form); setResult(response); setForm(initial); } catch (err) { setError(err.message); }
  }
  return (
    <div className="registration-screen">
      <div className="registration-screen__head"><Brand compact /><button className="back-button" onClick={onBack}>← Retour</button></div>
      <h1>Nouvelle patiente</h1><p>Le numéro de suivi est généré automatiquement et sera utilisé dans les écrans de la clinique.</p>
      <form className="form-card" onSubmit={submit}>
        <div className="form-grid"><label>Prénom<input name="firstName" value={form.firstName} onChange={change} required /></label><label>Nom<input name="lastName" value={form.lastName} onChange={change} required /></label></div>
        <label>Adresse e-mail<input name="email" type="email" value={form.email} onChange={change} required /></label>
        <label>Téléphone<input name="phoneNumber" value={form.phoneNumber} onChange={change} required /></label>
        <label>Mot de passe temporaire<input name="password" type="password" value={form.password} onChange={change} required /></label>
        {error && <p className="alert alert--error">{error}</p>}
        {result && <div className="tracking-result"><span>Numéro de suivi créé</span><strong>{result.trackingNumber}</strong></div>}
        <button className="primary-button">Créer le dossier</button>
      </form>
    </div>
  );
}
