import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useEffect, useState } from "react";

export default function EvolutionChart({ planchaId }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`/api/fieldbook/${planchaId}/evolution`)
      .then(r => r.json())
      .then(setData);
  }, [planchaId]);

  return (
    <LineChart width={350} height={250} data={data}>
      <CartesianGrid stroke="#ccc" />
      <XAxis dataKey="fecha" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="altura_cm" stroke="#4e72b0" />
      <Line type="monotone" dataKey="biomasa_g" stroke="#82ca9d" />
    </LineChart>
  );
}
