import React, { useState } from "react";
import PaymentCard from "./PaymentCard";
import BalanceWithPieChart from "./BalanceWithPieChart";

import { Link, useNavigate } from "react-router-dom";
import { FaArrowDown, FaArrowUp, FaMoneyCheckAlt } from "react-icons/fa";
import { FaMoneyBillTransfer, FaSackDollar } from "react-icons/fa6";
import { GoNote } from "react-icons/go";
import { TbMobiledata } from "react-icons/tb";
import { HiOutlineBanknotes } from "react-icons/hi2";
import QuickActions from "./QuickActions";

import DashboardMarquee from "./DashboardMarquee";
import Layout from "../Layout";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const transactions = [
    {
      name: "Gladys Kanyinda",
      amount: 256000,
      date: "12-03-2020",
      type: "income",
      status: "Processing",
    },
    { name: "Bairam Frootan", amount: -256000, date: "12-03-2020" },
    {
      name: "Fyodor Dyuzhenkov",
      amount: 256000,
      date: "12-03-2020",
      status: "Processing",
    },
    {
      name: "Alan Marti",
      amount: 256000,
      date: "12-03-2020",
      status: "Processing",
    },
    { name: "Mattie Blooman", amount: -256000, date: "12-03-2020" },
    { name: "Mattie Blooman", amount: -256000, date: "12-03-2020" },
  ];

  return (
    <>
      <Layout>
        {/* Scrollable Content */}
        <DashboardMarquee />
        <div className="flex overflow-x-auto gap-16 bg-white p-4  w-[100%]">
          <QuickActions />
          {/* {[
                "Transfer",
                "Pay bills",
                "Statement",
                "Mobile",
                "Top-up",
                "Subscription",
                "IPO",
              ].map((item) => (
                <div key={item} className="text-center w-[100%] ">
                  <div className="w-12 h-12 rounded-full  flex items-center justify-center mx-auto mb-2">
                    {item === "Transfer" ? (
                      <FaMoneyBillTransfer className="text-blue-600" />
                    ) : item === "Pay bills" ? (
                      <FaSackDollar className="text-pink-400" />
                    ) : item === "Statement" ? (
                      <GoNote className="text-indigo-600" />
                    ) : item === "Mobile" ? (
                      <TbMobiledata className="text-cyan-400" />
                    ) : item === "Top-up" ? (
                      <HiOutlineBanknotes className="text-fuchsia-600" />
                    ) : item === "Subscription" ? (
                      <FaMoneyCheckAlt className="text-teal-600" />
                    ) : (
                      <FaArrowUp className="text-orange-600" />
                    )}
                  </div>
                  <p className="text-sm font-medium">{item}</p>
                </div>
              ))} */}
        </div>

        <PaymentCard style={{ height: "300px", width: "100%" }} />
        {/* <div className="bg-white p-4 rounded-lg ">
              <DashboardSection />
            </div> */}

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
          {/* Bar Chart: Errors */}
          <div className="flex flex-col md:flex-row">
            {/* Balance Content */}

            {/* Pie Chart */}

            <div className="w-full md:w-[460px] lg:w-[100%]  mx-auto">
              <BalanceWithPieChart style={{ height: "400px", width: "100%" }} />
            </div>
          </div>

          {/* Line Chart: Growth Tracker */}
          <div className="bg-white p-4 rounded-xl shadow-md  w-[100%] ">
            <h3 className="text-lg font-bold text-green-500 mb-2">
              Growth Tracker
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              This shows the level of performance over time.
            </p>

            {/* Simulated Line Chart */}
            <div className="relative h-48 mt-4">
              <svg
                className="w-full h-full"
                viewBox="0 0 400 200"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Grid lines */}
                <line x1="0" y1="180" x2="400" y2="180" stroke="#e5e7eb" />
                <line x1="0" y1="140" x2="400" y2="140" stroke="#e5e7eb" />
                <line x1="0" y1="100" x2="400" y2="100" stroke="#e5e7eb" />
                <line x1="0" y1="60" x2="400" y2="60" stroke="#e5e7eb" />
                <line x1="0" y1="20" x2="400" y2="20" stroke="#e5e7eb" />

                {/* X-axis labels */}
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((label, i) => (
                  <text
                    key={i}
                    x={(i * 400) / 5}
                    y="195"
                    fontSize="12"
                    textAnchor="middle"
                    fill="#6b7280"
                  >
                    {label}
                  </text>
                ))}

                {/* Y-axis labels */}
                {[0, 50, 100, 150, 200].map((val, i) => (
                  <text
                    key={i}
                    x="30"
                    y={180 - (val / 200) * 160}
                    fontSize="12"
                    textAnchor="end"
                    fill="#6b7280"
                  >
                    {val}₦
                  </text>
                ))}

                {/* Line path */}
                <polyline
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                  points="0,160 80,140 160,120 240,80 320,60 400,20"
                />

                {/* Data points */}
                {[0, 80, 160, 240, 320, 400].map((x, i) => {
                  const y = [160, 140, 120, 80, 60, 20][i];
                  return <circle key={i} cx={x} cy={y} r="4" fill="#3b82f6" />;
                })}
              </svg>
            </div>
          </div>
        </div>

        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Recent Transactions */}
            <div className="bg-white p-4 rounded-lg shadow ">
              <h2 className="text-lg font-semibold mb-4 text-fuchsia-500">
                Recent Transactions
              </h2>
              {transactions.map((txn, idx) => (
                <div
                  key={idx}
                  className="flex justify-between mb-3 items-center"
                >
                  <div>
                    <p className="font-medium text-sm">{txn.name}</p>
                    <p className="text-xs text-gray-500">{txn.date}</p>
                  </div>
                  <div className="text-right">
                    {txn.status && (
                      <span className="text-xs text-white bg-blue-500 px-2 py-0.5 rounded-full mr-2">
                        {txn.status}
                      </span>
                    )}
                    <p
                      className={`text-sm font-semibold ${
                        txn.amount > 0 ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {txn.amount > 0 ? "+" : "-"}₦{" "}
                      {Math.abs(txn.amount).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Monthly Credits */}
            <div className="bg-white p-4 rounded-lg shadow ">
              <h2 className="text-lg font-semibold mb-4 text-blue-400">
                Monthly Credits
              </h2>
              <div className="flex justify-between items-end h-60">
                {[20, 40, 60, 70, 80, 90, 100, 120, 150, 170, 200, 230].map(
                  (val, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div
                        className="bg-blue-500 rounded w-6"
                        style={{ height: `${val}px` }}
                      ></div>
                      <span className="text-xs mt-1">
                        {
                          [
                            "Jan",
                            "Feb",
                            "Mar",
                            "Apr",
                            "May",
                            "Jun",
                            "Jul",
                            "Aug",
                            "Oct",
                            "Sep",
                            "Nov",
                            "Dec",
                          ][idx]
                        }
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Balance Content */}
            {/* <div className="bg-white p-4 rounded-lg shadow">
                  <h2 className="text-lg font-semibold mb-4">Balance Content</h2>
                  <div className="mb-4">
                    <p className="text-sm text-gray-500">Income</p>
                    <p className="text-xl font-bold">$5,745.50</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Expense</p>
                    <p className="text-xl font-bold">$3,545.95</p>
                  </div>
                </div> */}

            {/* Account Balance */}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Dashboard;
