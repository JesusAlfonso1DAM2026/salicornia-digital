import daysSince from "../utils/daysSince";

export default function FieldbookList({ entries }) {
  return (
    <div>
      {entries.map(e => (
        <div key={e.id} className="bg-white p-3 rounded shadow mb-3">
          <strong>{e.date} {e.time}</strong>
          <p>Altura: {e.height_cm} cm</p>
          <p>Biomasa: {e.biomass_g} g</p>
          <p>Ramas: {e.branches}</p>
          <p>Notas: {e.notes}</p>
          <p className="font-bold">Edad cultivo: {daysSince(e.date)} días</p>
        </div>
      ))}
    </div>
  );
}

