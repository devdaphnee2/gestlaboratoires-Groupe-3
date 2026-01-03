import { useState } from 'react';
import axios from 'axios';

export default function Inscription() {
  const [form, setForm] = useState({
    nom: '',
    prenom: '',
    email: '',
    mot_de_passe: '',
    mot_de_passe_confirm: '',
    role: 'ENS',
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/register', form);
      alert('Inscription réussie ! Token : ' + res.data.token);
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto border rounded">
      <h2 className="text-xl mb-4">INSCRIPTION - Gestion des Laboratoires</h2>

      <input name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required />
      <input name="prenom" placeholder="Prénom" value={form.prenom} onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input type="password" name="mot_de_passe" placeholder="Mot de passe" value={form.mot_de_passe} onChange={handleChange} required />
      <input type="password" name="mot_de_passe_confirm" placeholder="Confirmer le mot de passe" value={form.mot_de_passe_confirm} onChange={handleChange} required />

      <select name="role" value={form.role} onChange={handleChange} required>
        <option value="ENS">Enseignant</option>
        <option value="RESP">Responsable de laboratoire</option>
      </select>

      <button type="submit" className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">S'INSCRIRE</button>
    </form>
  );
}
