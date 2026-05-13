import { useState } from "react";
import { createFieldbookEntry } from "../api/fieldbook";

export default function FieldbookForm({ onSaved }) {
  const [form, setForm] = useState({
    planchaId: "",
    macetaId: "",
    date: "",
    time: "",
    height: "",
    branches: "",
    biomass: "",
    notes: "",
    genetic: false
  });

  function update(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function submit(e) {
    e.preventDefault();
    await createFieldbookEntry(form);
    onSaved();
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-4">
      <input className="w-full mb-2 p-2 border rounded" name="planchaId" placeholder="Plancha" onChange={update} required />
      <input className="w-full mb-2 p-2 border rounded" name="macetaId" placeholder="Maceta" onChange={update} />
      <input className="w-full mb-2 p-2 border rounded" type="date" name="date" onChange={update} required />
      <input className="w-full mb-2 p-2 border rounded" type="time" name="time" onChange={update} required />
      <input className="w-full mb-2 p-2 border rounded" name="height" placeholder="Altura (cm)" onChange={update} required />
      <input className="w-full mb-2 p-2 border rounded" name="branches" placeholder="Ramas" onChange={update} required />
      <input className="w-full mb-2 p-2 border rounded" name="biomass" placeholder="Biomasa (g)" onChange={update} required />
      <textarea className="w-full mb-2 p-2 border rounded" name="notes" placeholder="Notas" onChange={update} />
      <label className="flex items-center gap-2 mb-2">
        <input type="checkbox" name="genetic" onChange={update} />
        Genética
      </label>
      <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">Guardar</button>
    </form>
  );
}
