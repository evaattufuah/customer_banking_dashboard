import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";

// Register required components
ChartJS.register(ArcElement, Tooltip, Legend, Title);

const BalanceWithPieChart = () => {
  // Financial data
  const income = 5745.5;
  const expenses = 3545.95;
  const loan = -2545.95;

  // Chart data
  const data = {
    labels: ["Income", "Expenses", "Loan"],
    datasets: [
      {
        label: "Amount (₦)",
        data: [income, expenses, loan],
        backgroundColor: [
          "rgba(54, 162, 235, 0.8)", // Blue - Income
          "rgba(255, 99, 132, 0.8)", // Red - Expenses
          "rgba(75, 192, 192, 0.8)", // Teal - Loan
        ],
        borderColor: "white",
            borderWidth: 2
        
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
     
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.label || "";
            const value = context.raw.toLocaleString();
            return `${label}: ₦${value}`;
          },
        },
      },
      title: {
        display: true,
        font: {
          size: 14,
        },
      },
    },
    cutout: "0%", // Use "50%" for donut style
  };

  return (
    <div className="flex flex-col md:flex-row  bg-white p-4 rounded-xl shadow-md w-full ">
      {/* Balance Summary */}
      <div className="bg-white p-6  md:w-1/2">
        <h2 className="text-lg font-semibold mb-6 text-orange-400">
          Balance Summary
        </h2>

        <div className="space-y-2">
          <div>
            <p className="text-sm text-gray-500">Total Income</p>
            <p className="text-xl font-bold text-green-600">
              ₦{income.toLocaleString()}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Total Expenses</p>
            <p className="text-xl font-bold text-blue-600">
              ₦{expenses.toLocaleString()}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Loan Repayment</p>
            <p className="text-xl font-bold text-red-600">
              ₦{loan.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-white ml-8 md:w-1/2 flex flex-col">
       
        <div className="flex-1">
          <Pie data={data} options={options} />
        </div>
      </div>
    </div>
  );
};

export default BalanceWithPieChart;
