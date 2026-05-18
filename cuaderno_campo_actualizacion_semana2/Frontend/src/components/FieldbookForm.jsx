import { useState } from "react";

export default function FieldbookForm({ planchaId, macetaId, onSaved }) {
  const [form, setForm] = useState({
    altura_cm: "",
    n_ramificaciones: "",
    biomasa_g: "",
    observaciones: "",
    foto_base64: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handlePhoto(e) {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, foto_base64: reader.result });
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      plancha_id: planchaId,
      maceta_id: macetaId,
      fecha: new Date().toISOString().slice(0, 10),
      hora: new Date().toLocaleTimeString("es-ES", { hour12: false }),
      ...form
    };

    await fetch("/api/fieldbook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    onSaved();
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <input name="altura_cm" placeholder="Altura (cm)" onChange={handleChange} />
      <input name="n_ramificaciones" placeholder="Ramificaciones" onChange={handleChange} />
      <input name="biomasa_g" placeholder="Biomasa (g)" onChange={handleChange} />
      <textarea name="observaciones" placeholder="Observaciones" onChange={handleChange} />

      <input type="file" accept="image/*" capture="environment" onChange={handlePhoto} />

      {form.foto_base64 && (
        <img src={form.foto_base64} className="w-32 rounded" />
      )}

      <button className="btn-primary">Guardar</button>
    </form>
  );
}

