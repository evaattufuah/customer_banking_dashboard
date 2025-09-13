
import SpendingLineChart from "./SpendingLineChart";
import "./animation.css";
import Layout from "../Layout";

import { FaExchangeAlt } from "react-icons/fa";

const Analytics = () => {
  const catColors = {
    "Dining 🍽️": "bg-rose-100 text-rose-700",
    "Bills 💡": "bg-amber-100 text-amber-700",
    "Shopping 🛍️": "bg-violet-100 text-violet-700",
    "Income 💰": "bg-emerald-100 text-emerald-700",
  };
  return (
        <Layout>
    
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Financial Overview
      </h1>
      
      {/* KPI Cards */}
      <div className="flex flex-wrap gap-6 mb-8 justify-center md:justify-start">
        {/* Current Balance */}

        <div className="bg-orange-200 border-l-4 border-green-600 p-6 rounded-lg shadow-lg min-w-80 flex-1 md:flex-none card-animate">
          <div className="flex items-center mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2 text-green-600"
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
            <h2 className="font-bold">Monthly Savings</h2>
          </div>
          <p className="text-2xl font-bold ">₦100,450</p>
          <p className="text-gray-600 text-sm">₦100,000 this month</p>
        </div>
        {/* Monthly Spending */}
        <div className="bg-pink-200 border-l-4 border-fuchsia-500 p-6 rounded-lg shadow-lg min-w-80 flex-1 md:flex-none card-animate">
          <div className="flex items-center mb-2">
            <h2 className="font-bold"> 💵 Monthly Spending</h2>
          </div>
          <p className="text-2xl font-bold">₦50,200</p>
          <p className="text-gray-600 text-sm">Below budget</p>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500  p-6 rounded-lg shadow-lg min-w-80 flex-1 md:flex-none card-animate">
          <div className="flex items-center mb-2">
            <span className="text-yellow-400 text-lg mr-2">💰</span>
            <h2 className="font-bold">Available Credit</h2>
          </div>
          <p className="text-2xl font-bold">₦59,000</p>
          <p className="text-gray-500 text-sm">Of ₦20,000 limit</p>
        </div>

        {/* Income */}
        <div className="bg-yellow-100 border-l-4 border-green-500 p-6 rounded-lg shadow-lg min-w-80 flex-1 md:flex-none card-animate">
          <div className="flex items-center mb-2">
            <h2 className="font-bold "> 🏦Income This Month</h2>
          </div>
          <p className="text-2xl font-bold">₦300,8000</p>

          <p className="text-gray-600 text-sm">Salary received</p>
        </div>

        {/* Available Credit */}
      </div>{" "}
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Spending by Category */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-bold mb-4">Spending by Category</h3>
          <div className="space-y-3">
            {[
              {
                label: "Dining",
                amount: "₦48,000",
                pct: 30,
                color: "bg-red-500",
              },
              {
                label: "Shopping",
                amount: "₦400,000",
                pct: 25,
                color: "bg-blue-500",
              },
              {
                label: "Bills",
                amount: "₦500,000",
                pct: 20,
                color: "bg-purple-500",
              },
              {
                label: "Transport",
                amount: "₦200,000",
                pct: 10,
                color: "bg-yellow-500",
              },
              {
                label: "Entertainment",
                amount: "₦500,000",
                pct: 7.5,
                color: "bg-pink-500",
              },
              {
                label: "Other",
                amount: "₦120,000",
                pct: 7.5,
                color: "bg-gray-500",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-center">
                <div
                  className={`w-4 h-4 ${item.color} rounded-full mr-3`}
                ></div>
                <span className="w-24 text-sm text-gray-700">{item.label}</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className={`${item.color} h-2 rounded-full`}
                    style={{ width: `${item.pct}%` }}
                  ></div>
                </div>
                <span className="ml-2 text-sm font-medium">{item.amount}</span>
              </div>
            ))}
          </div>
        </div>
        {/* <div className="bg-white p-6 rounded-xl shadow-md">
          <div className="w-96 mx-auto">
            <SpendingDoughnutChart />
          </div>
        </div> */}
        {/* Monthly Trend */}

        <SpendingLineChart />
      </div>
      {/* Transactions Dashboard - Side by Side Layout */}
      <div className="mt-8 flex flex-col lg:flex-row gap-6">
        {/* Recent Transactions Section */}
        <div className="bg-white p-6 rounded-xl shadow-md flex-1">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FaExchangeAlt /> Recent Transactions
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-2">Description</th>
                  <th className="pb-2">Date</th>
                  <th className="pb-2">Category</th>
                  <th className="pb-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    desc: "Starbucks",
                    date: "Jun 10",
                    cat: "Dining 🍽️",
                    amt: "₦52,000.50",
                    color: "text-red-600",
                  },
                  {
                    desc: "Electric Bill",
                    date: "Jun 8",
                    cat: "Bills 💡",
                    amt: "₦124,000.00",
                    color: "text-red-600",
                  },
                  {
                    desc: "Grocery Store",
                    date: "Jun 7",
                    cat: "Shopping 🛍️",
                    amt: "₦89,000.30",
                    color: "text-red-600",
                  },
                  {
                    desc: "Salary Deposit",
                    date: "Jun 5",
                    cat: "Income 💰",
                    amt: "₦300,800.00",
                    color: "text-green-600",
                  },
                  {
                    desc: "Airtime",
                    date: "Jun 1",
                    cat: "MTN ⚡",
                    amt: "₦50,800.00",
                    color: "text-green-600",
                  },
                ].map((tx, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-3">{tx.desc}</td>
                    <td>{tx.date}</td>
                    <td>
                      <span
                        className={`text-xs px-2 py-1 rounded-full shadow-sm font-medium flex items-center gap-1 w-fit ${
                          catColors[tx.cat]
                        }`}
                      >
                        {tx.cat}
                      </span>
                    </td>
                    <td className={`text-right font-medium ${tx.color}`}>
                      {tx.amt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Spending Summary */}
          <div className="text-sm mt-4 text-right text-gray-500">
            Total Spend:{" "}
            <span className="font-medium text-red-600">₦536,500.8</span>
          </div>
        </div>

        {/* Most Frequent Transaction Category Box */}
        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm text-center">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">
            🧮 Most Frequent Category
          </h3>
          <div className="text-xl font-bold text-indigo-600">🛒 Groceries</div>
          <p className="text-sm text-gray-500 mt-1">
            18 transactions this month
          </p>

          {/* Additional Insight */}
          <div className="mt-4 text-left">
            <div className="mt-4 text-left">
              <p className="text-xs text-gray-600 mb-6 transition duration-500 hover:scale-105 fade-in">
                🧾{" "}
                <span className="font-semibold mb-6 ">
                  Total Grocery Spend:
                </span>
                <span className="text-red-600 font-bold">₦89000.30</span>
              </p>
              <p className="text-xs text-gray-600 mb-6 transition duration-500 hover:scale-105 fade-in">
                💳{" "}
                <span className="font-semibold">
                  Avg. Spend per Transaction:
                </span>
                ₦45000.68 (across 18 purchases)
              </p>
              <p className="text-xs text-gray-600 mb-6 transition duration-500 hover:scale-105 fade-in">
                📈 <span className="font-semibold">Monthly Trend:</span> +12% vs
                last month
              </p>
              <p className="text-xs text-gray-600 mb-6 transition duration-500 hover:scale-105 fade-in">
                📊 <span className="font-semibold">Highest Spend Day:</span>{" "}
                July 14th ( ₦7900.45)
              </p>
              <p className="text-xs text-gray-600 mb-6 transition duration-500 hover:scale-105 fade-in">
                📦 <span className="font-semibold">Top Spend Category:</span>{" "}
                Pantry Staples (26.1% of total)
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Financial Tip */}
      <div className="mt-8 bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
        <h3 className="text-lg font-bold text-blue-800">💡 Tip of the Month</h3>
        <p className="text-blue-700 mt-2">
          You can save $200/month by reducing dining out by 30%. Try cooking at
          home more!
        </p>
      </div>
      </div>
          </Layout>
      
  );
};

export default Analytics;
