import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function SpeedChart({ history = [] }) {
  const labels = history.map((item) =>
    new Date(item.createdAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  );

  const speed = history.map((item) => item.speed);

  const data = {
    labels,

    datasets: [
      {
        label: "Speed (m/s)",

        data: speed,

        borderWidth: 1,
      },
    ],
  };

  return <Bar data={data} />;
}