import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

// Register required elements
ChartJS.register(ArcElement, Tooltip, Legend);

const SpendingDoughnutChart = () => {
  const data = {
    labels: [
      "🥘 Dining",
      "🛒 Shopping",
      "💡 Bills",
      "🚕 Transport",
      "🎬 Entertainment",
      "🔧 Other",
    ],
    datasets: [
      {
        label: "Daily Spending",
        data: [480, 400, 320, 160, 120, 0], // Values in ₦
        backgroundColor: [
          "#FF6384", // Dining
          "#36A2EB", // Shopping
          "#FFCE56", // Bills
          "#4BC0C0", // Transport
          "#9966FF", // Entertainment
          "#E7E9ED", // Other
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "right",
      },
      title: {
        display: true,
        text: "🛍️ Daily Spending Breakdown: Where Your Money Goes",
        font: {
          size: 16,
          weight: "bold",
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.parsed;
            return `₦${value.toLocaleString()}`;
          },
        },
      },
    },
  };

  return (
    <div style={{ width: "300px", height: "300px", margin: "0 auto" }}>
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default SpendingDoughnutChart;
