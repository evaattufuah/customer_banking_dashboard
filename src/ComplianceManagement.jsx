import React, { useState } from "react";
import Layout from "../Layout";

import {

  FaExchangeAlt,
  FaMoneyCheckAlt,
  FaCreditCard,
  FaTools,
  FaFileAlt,
  FaShieldAlt,
  FaBell,
  FaUnlockAlt,
} from "react-icons/fa";

const ComplianceManagement = () => {
  const [file, setFile] = useState(null);
  const [documentStatus, setDocumentStatus] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [transactions, setTransactions] = useState([
    { date: "2024-08-01", account: "Savings", type: "Grocery", amount: "$150" },
    {
      date: "2024-07-30",
      account: "Current",
      type: "Electricity",
      amount: "$60",
    },
    { date: "2024-07-25", account: "Loan", type: "Repayment", amount: "$600" },
  ]);
  const [filteredTransactions, setFilteredTransactions] =
    useState(transactions);

  const handleDownload = () => alert("Downloading...");
  const handleUpload = () => document.getElementById("uploadInput").click();
  const handleAcknowledge = () => alert("Acknowledged!");
  const handleSend = () => {
    if (file) {
      setDocumentStatus("Sent to the team in charge");
      setTimeout(() => setDocumentStatus(""), 3000);
    } else {
      alert("Please upload a document first.");
    }
  };

  const handleFileChange = (e) => setFile(e.target.files[0]);
  const handleSearch = () => {
    if (dateFilter) {
      const result = transactions.filter((tx) => tx.date === dateFilter);
      setFilteredTransactions(result);
    } else {
      setFilteredTransactions(transactions);
    }
  };

  return (
    <Layout>
      <div className="p-6 ">
        {/* Recent Transactions Filter + Table */}
        <h2 className="text-2xl font-bold mb-7">Compliance Management</h2>

        <div>
          <h2 className="text-xl font-semibold">Hello, Alex Camila 👋</h2>
          <p className="text-sm text-gray-600 mb-5">
            Welcome back to your dashboard
          </p>
        </div>

        {/* Existing Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Loan Overview */}
          <div className="bg-white rounded-lg p-4 shadow">
            <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <span className="p-2 rounded-full text-green-500">
                <FaMoneyCheckAlt />
              </span>
              Loan & Facility Overview
            </h2>

            <p className="text-xl font-bold">₦8,000.00</p>
            <p>Repayment due: May 25, 2024</p>
            <p className="text-green-600 text-sm mt-2">Good standing</p>
          </div>

          {/* Cards & Limits */}
          <div className="bg-white rounded-lg p-4 shadow">
            <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <span className="p-2 rounded-full text-fuchsia-500">
                <FaCreditCard />
              </span>
              Cards & Limits
            </h2>
            <p>Visa Debit - ₦500 of ₦2000</p>
            <button
              onClick={() => alert("Card toggled")}
              className="mt-2 text-red-500 hover:underline"
            >
              Block/Unblock
            </button>
          </div>

          {/* Service Requests */}
          <div className="bg-white rounded-lg p-4 shadow">
            <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <FaTools /> Service Requests
            </h2>
            <p>Open requests: 1</p>
            <p className="text-sm">Status: Pending KYC</p>
          </div>

          {/* Compliance / KYC */}
          <div className="bg-white rounded-lg p-4 shadow">
            <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <FaShieldAlt /> Compliance / KYC
            </h2>
            <p>KYC Level: Tier 2</p>
            <p>2 outstanding compliance requirements</p>
            <button
              onClick={handleUpload}
              className="mt-2 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-500"
            >
              Upload Documents
            </button>
            <input
              id="uploadInput"
              type="file"
              hidden
              onChange={handleFileChange}
            />
            {file && <p className="text-sm mt-2">Selected: {file.name}</p>}
            <button
              onClick={handleSend}
              className="mt-2 ml-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-500"
            >
              Send
            </button>
            {documentStatus && (
              <p className="text-green-500 text-sm mt-2">{documentStatus}</p>
            )}
          </div>

          {/* Messages & Notifications */}
          <div className="bg-white rounded-lg p-4 shadow">
            <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <span className="  p-2 rounded-full text-blue-500">
                <FaBell />
              </span>
              Messages & Notifications
            </h2>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>Compliance reminder</li>
              <li>New service offers</li>
              <li>Security alert</li>
            </ul>
          </div>

          {/* Self-Service Tools */}
          <div className="bg-white rounded-lg p-4 shadow">
            <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <span className="p-2 rounded-full text-red-500">
                <FaUnlockAlt />
              </span>
              Self-Service Tools
            </h2>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>Change PIN / password</li>
              <li>Request statement</li>
              <li>Manage beneficiaries</li>
            </ul>
          </div>
        </div>
        {/* <div className="bg-white rounded-lg p-4 shadow mb-6">
     
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <FaExchangeAlt /> Recent Transactions
        </h2>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="border px-3 py-2 rounded w-full sm:w-auto"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500"
          >
            Search
          </button>
        </div>

        <table className="w-full text-sm border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left border">Date</th>
              <th className="p-2 text-left border">Account</th>
              <th className="p-2 text-left border">Type</th>
              <th className="p-2 text-left border">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-2 text-center border">
                  No transactions found.
                </td>
              </tr>
            ) : (
              filteredTransactions.map((tx, index) => (
                <tr key={index}>
                  <td className="p-2 border">{tx.date}</td>
                  <td className="p-2 border">{tx.account}</td>
                  <td className="p-2 border">{tx.type}</td>
                  <td className="p-2 border">{tx.amount}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div> */}
      </div>
    </Layout>
  );
};

export default ComplianceManagement;
