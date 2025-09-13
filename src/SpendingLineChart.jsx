import React, { useRef, useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
);

const SpendingLineChart = () => {
  const chartRef = useRef(null);
  const [gradient, setGradient] = useState(null);

  useEffect(() => {
    const chart = chartRef.current;

    if (!chart) return;

    const ctx = chart.ctx;
    const width = ctx.canvas.width;

    // Gradient mimicking SVG: red → purple → blue
    const gradientStroke = ctx.createLinearGradient(0, 0, width, 0);
    gradientStroke.addColorStop(0, "#ef4444"); // Red
    gradientStroke.addColorStop(0.5, "#8b5cf6"); // Purple
    gradientStroke.addColorStop(1, "#3b82f6"); // Blue

    setGradient(gradientStroke);
  }, []);

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Spending",
        data: [40, 50, 60, 55, 65, 70],
        borderColor: gradient || "#3b82f6",
        backgroundColor: "transparent",
        borderWidth: 3,
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { mode: "index", intersect: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 10 },
        grid: { color: "#eee" },
      },
      x: {
        grid: { display: false },
      },
    },
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-lg font-bold mb-4">Spending Trend (Last 6 Months)</h3>

      {/* Optional SVG reference gradient */}
      <svg width="0" height="0">
        <defs>
          <linearGradient id="gradientLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" /> {/* Red */}
            <stop offset="50%" stopColor="#8b5cf6" /> {/* Purple */}
            <stop offset="100%" stopColor="#3b82f6" /> {/* Blue */}
          </linearGradient>
        </defs>
      </svg>

      <div className="h-60">
        <Line
          ref={(ref) => {
            if (ref) chartRef.current = ref;
          }}
          data={data}
          options={options}
        />
      </div>

      <p className="text-center text-sm text-gray-500 mt-4">
        Spending increased by 12% from last month
      </p>
    </div>
  );
};

export default SpendingLineChart;
