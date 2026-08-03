import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function ActivityChart({ history = [] }) {
  const labels = history.map((item) =>
    new Date(item.createdAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  );

  const steps = history.map((item) => item.steps);

  const data = {
    labels,

    datasets: [
      {
        label: "Steps",

        data: steps,

        borderWidth: 3,

        tension: 0.4,

        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        position: "top",
      },

      title: {
        display: true,
        text: "Steps History",
      },
    },
  };

  return <Line data={data} options={options} />;
}