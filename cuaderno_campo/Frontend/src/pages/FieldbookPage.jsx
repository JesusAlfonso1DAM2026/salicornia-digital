import { useEffect, useState } from "react";
import { fetchFieldbook } from "../api/fieldbook";
import FieldbookForm from "../components/FieldbookForm";
import FieldbookList from "../components/FieldbookList";
import FieldbookChart from "../components/FieldbookChart";

export default function FieldbookPage() {
  const [entries, setEntries] = useState([]);

  async function load() {
    const data = await fetchFieldbook("PL-001");
    setEntries(data);
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Cuaderno de Campo</h1>

      <FieldbookForm onSaved={load} />

      <h2 className="text-xl font-semibold mt-6 mb-2">Historial</h2>
      <FieldbookList entries={entries} />

      <h2 className="text-xl font-semibold mt-6 mb-2">Evolución</h2>
      <FieldbookChart entries={entries} />
    </div>
  );
}


