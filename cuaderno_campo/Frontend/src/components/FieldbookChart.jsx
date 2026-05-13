import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function FieldbookChart({ entries }) {
  const data = {
    labels: entries.map(e => e.date),
    datasets: [
      {
        label: "Altura (cm)",
        data: entries.map(e => e.height_cm),
        borderColor: "blue",
        tension: 0.3
      },
      {
        label: "Biomasa (g)",
        data: entries.map(e => e.biomass_g),
        borderColor: "green",
        tension: 0.3
      }
    ]
  };

  return <Line data={data} />;
}

