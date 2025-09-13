import React, { useState } from "react";
import PaymentCard from "./PaymentCard";
import BalanceWithPieChart from "./BalanceWithPieChart";

import { Link, useNavigate } from "react-router-dom";
import { FaArrowDown, FaArrowUp, FaMoneyCheckAlt } from "react-icons/fa";
import { FaMoneyBillTransfer, FaSackDollar } from "react-icons/fa6";
import { GoNote } from "react-icons/go";
import { TbMobiledata } from "react-icons/tb";
import { HiOutlineBanknotes } from "react-icons/hi2";

import DashboardSection from "./DashboardSection";

const Testing = () => {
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
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* ========== LEFT SIDEBAR ========== */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-linear-to-t from-sky-500 to-indigo-500 text-white transition-all duration-300 ease-in-out flex flex-col`}
      >
        {/* Logo & Title */}
        <div className="p-6 flex items-center space-x-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="fixed top-6  left-8 z-50 p-2 bg-indigo-500 text-white rounded-full hover:bg-indigo-500 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    sidebarOpen
                      ? "M4 6h16M4 12h16M4 18h16"
                      : "M6 18L18 6M6 6l12 12"
                  }
                />
              </svg>
            </button>
          </div>
          {sidebarOpen && <h1 className="text-xl font-bold">EvaRichy</h1>}
        </div>

        {/* Navigation */}
        <nav className="mt-4 flex-1 px-4 space-y-2">
          <Link
            to="/analytics"
            className="w-full text-left px-4 py-3 hover:bg-purple-400 rounded-lg transition flex items-center space-x-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            {sidebarOpen && <span>Analytics</span>}
          </Link>

          <Link
            to="/user_management"
            className="w-full text-left px-4 py-3 hover:bg-purple-400  rounded-lg transition flex items-center space-x-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            {sidebarOpen && <span>User Management</span>}
          </Link>

          <Link
            to="/compliance_management"
            className="w-full text-left px-4 py-3 hover:bg-purple-400  rounded-lg transition flex items-center space-x-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            {sidebarOpen && <span>Compliance Management</span>}
          </Link>

          <Link
            to="/faqs_manager"
            className="w-full text-left px-4 py-3 hover:bg-purple-400  rounded-lg transition flex items-center space-x-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {sidebarOpen && <span>FAQs Manager</span>}
          </Link>

          <Link
            to="/view"
            className="w-full text-left px-4 py-3 hover:bg-purple-400  rounded-lg transition flex items-center space-x-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
              />
            </svg>
            {sidebarOpen && <span>View</span>}
          </Link>
          <Link
            to="/card_management"
            className="w-full text-left px-4 py-3 hover:bg-purple-400  rounded-lg transition flex items-center space-x-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
              />
            </svg>
            {sidebarOpen && <span>Card Management</span>}
          </Link>

          <Link
            to="/settings"
            className="w-full text-left px-4 py-3 hover:bg-purple-400  rounded-lg transition flex items-center space-x-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {sidebarOpen && <span>Settings</span>}
          </Link>
        </nav>

        {/* Sign Out */}
        <div className="p-4 border-t border-purple-700">
          <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-200 hover:bg-purple-400 rounded-lg transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            {sidebarOpen && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      {/* ========== MAIN CONTENT ========== */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
          {/* Search Bar */}
          <div className="relative w-64">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-400 absolute left-3 top-2.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* User & Notifications */}
          <div className="flex items-center space-x-6">
            <button className="text-gray-600 hover:text-purple-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-5 5v-5zM11 19H7a2 2 0 01-2-2V7a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2h-4"
                />
              </svg>
            </button>
            <div className="flex items-center space-x-2">
              <img
                src="https://i.pravatar.cc/150?img=32"
                alt="User"
                className="w-8 h-8 rounded-full border-2 border-purple-500"
              />
              <span className="text-gray-800 font-medium">Alex Camila</span>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}

        <main className="flex-1 p-6 overflow-y-auto bg-white">
          <div className="flex overflow-x-auto gap-20 mt-6 bg-white p-4 ">
            {[
              "Transfer",
              "Pay bills",
              "Statement",
              "Mobile",
              "Top-up",
              "Subscription",
              "IPO",
            ].map((item) => (
              <div key={item} className="text-center min-w-[80px]">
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
            ))}
          </div>

          <PaymentCard />
          {/* <div className="bg-white p-4 rounded-lg ">
            <DashboardSection />
          </div> */}

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Bar Chart: Errors */}
            <div className="flex flex-col md:flex-row">
              {/* Balance Content */}

              {/* Pie Chart */}

              <div className="w-full md:w-[460px] lg:w-[500px] mx-auto">
                <BalanceWithPieChart
                  style={{ height: "300px", width: "100%" }}
                />
              </div>
            </div>

            {/* Line Chart: Growth Tracker */}
            <div className="bg-white p-4 rounded-xl shadow-md  w-[500px] ">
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
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map(
                    (label, i) => (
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
                    )
                  )}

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
                      {val}N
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
                    return (
                      <circle key={i} cx={x} cy={y} r="4" fill="#3b82f6" />
                    );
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
                        {txn.amount > 0 ? "+" : "-"}N{" "}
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
        </main>
      </div>
    </div>
  );
};

export default Testing;
