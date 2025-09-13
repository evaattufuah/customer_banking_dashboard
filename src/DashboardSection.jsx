import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const DashboardSection = () => {
  const data = [
    {
      name: "Anne-Markink",
      account: "2045-30003956",
      amount: "N 2,56,000",
      percent: 56,
      color: "#3b82f6",
    },
    {
      name: "Jurrien Oldhof",
      account: "2045-30003956",
      amount: "N 2,56,000",
      percent: 56,
      color: "#60a5fa",
    },
    {
      name: "Jurrien Oldhof",
      account: "2045-30003956",
      amount: "N 2,56,000",
      percent: 56,
      color: "#a855f7",
    },
  ];

  return (
    <div className="p-6 bg-white min-h-screen">
      {/* Account Balance Card */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-5 w-80 shadow-lg mb-6">
        <p className="text-sm opacity-80">Account balance</p>
        <h2 className="text-3xl font-bold">N25,560</h2>
        <span className="text-xs bg-white text-blue-600 px-2 py-1 rounded-full font-semibold">
          Primary
        </span>
      </div>

      {/* DPS List */}
      <h3 className="text-gray-800 font-semibold mb-3">DPS</h3>
      <div className="bg-white rounded-xl shadow p-4 space-y-4 w-96">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <div className="w-12 h-12">
              <CircularProgressbar
                value={item.percent}
                text={`${item.percent}%`}
                styles={buildStyles({
                  textSize: "0",
                  pathColor: item.color,
                  trailColor: "#e5e7eb",
                })}
              />
            </div>
            <div className="flex-1 ml-3">
              <p className="text-gray-900 font-medium">{item.name}</p>
              <p className="text-xs text-gray-500">{item.account}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-900 font-medium">{item.amount}</p>
              <p className="text-blue-500 text-sm">{item.percent}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardSection;
