import { useEffect, useState } from "react";

export default function FieldbookList({ planchaId }) {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetch(`/api/fieldbook/${planchaId}`)
      .then(r => r.json())
      .then(setEntries);
  }, [planchaId]);

  return (
    <div className="space-y-3">
      {entries.map(e => (
        <div key={e.id} className="p-3 bg-white shadow rounded">
          <p><strong>{e.fecha} {e.hora}</strong></p>
          <p>Altura: {e.altura_cm} cm</p>
          <p>Biomasa: {e.biomasa_g} g</p>
          <p>{e.observaciones}</p>
          {e.foto_base64 && <img src={e.foto_base64} className="w-32 mt-2 rounded" />}
        </div>
      ))}
    </div>
  );
}


