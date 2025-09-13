import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import View from "./View";
import banks from "./assets/image/banks.png"; 

import {
  FaLock,
  FaUnlock,
  FaRedo,
  FaRegCreditCard,
  FaBell,
  FaFileAlt,
  FaEye,
  FaEyeSlash,
  FaTimes,
} from "react-icons/fa";
import SideBar from "./SideBar";
import Layout from "../Layout";

const cardData = {
  cardType: "Visa",
  cardNumber: "**** **** **** 452",
  status: "Active",
  limit: 200000,
  available: "₦500,000.54", // as a string
  transactions: [
    {
      date: "2025-08-01",
      merchant: "Jumia",
      amount: "₦25,000",
      status: "Successful",
    },
    {
      date: "2025-07-28",
      merchant: "Netflix",
      amount: "₦5,200",
      status: "Successful",
    },
    {
      date: "2025-07-25",
      merchant: "Shoprite",
      amount: "₦12,000",
      status: "Failed",
    },
  ],
};

const CardManagement = () => {
  const [cardBlocked, setCardBlocked] = useState(false);
  const [showNumber, setShowNumber] = useState(false);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const toggleCardBlock = () => {
    const action = cardBlocked ? "unblocked" : "blocked";
    const confirmToggle = window.confirm(
      `Are you sure you want to ${action} your card?`
    );
    if (confirmToggle) {
      setCardBlocked(!cardBlocked);
      alert(`Card has been ${action}.`);
    }
  };

  const toggleAlerts = () => {
    const action = alertsEnabled ? "disable" : "enable";
    const confirmAlert = window.confirm(
      `Do you want to ${action} transaction alerts?`
    );
    if (confirmAlert) {
      setAlertsEnabled(!alertsEnabled);
      alert(`Transaction alerts ${action}d.`);
    }
  };

  const toggleNumberView = () => setShowNumber(!showNumber);

  const handleReplacementRequest = () => {
    const confirmed = window.confirm("Request a replacement card?");
    if (confirmed) alert("Your replacement card request has been submitted.");
  };

  const handleStatementView = () => {
    setShowModal(true);
  };

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-4">Card Management</h2>

      {/* Card Overview */}
      <div className="bg-white rounded shadow p-4 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FaRegCreditCard /> Your {cardData.cardType} Card
          </h3>
          <button
            onClick={toggleNumberView}
            className="text-sm text-blue-600 hover:underline flex items-center gap-1"
          >
            {showNumber ? (
              <>
                <FaEyeSlash /> Hide
              </>
            ) : (
              <>
                <FaEye /> Show
              </>
            )}
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <p className="text-lg font-mono mb-2">
              {showNumber ? "9867 1245 1239 452" : cardData.cardNumber}
            </p>
            <p>
              Status:{" "}
              <span className={cardBlocked ? "text-red-600" : "text-green-600"}>
                {cardBlocked ? "Blocked" : cardData.status}
              </span>
            </p>
            <p>Limit: ₦{cardData.limit.toLocaleString()}</p>
            <p>Available: ₦{cardData.available.toLocaleString()}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={toggleCardBlock}
              className="px-4 py-2 rounded text-white bg-red-600 hover:bg-red-500 flex items-center gap-2"
            >
              {cardBlocked ? <FaUnlock /> : <FaLock />}
              {cardBlocked ? "Unblock Card" : "Block Card"}
            </button>
            <button
              onClick={handleReplacementRequest}
              className="px-4 py-2 rounded text-white bg-blue-600 hover:bg-blue-500 flex items-center gap-2"
            >
              <FaRedo /> Request Replacement
            </button>
            <button
              onClick={handleStatementView}
              className="px-4 py-2 rounded text-white bg-gray-700 hover:bg-gray-600 flex items-center gap-2"
            >
              <FaFileAlt /> View Statements
            </button>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="bg-white rounded shadow p-4 mb-6">
        <h3 className="text-lg font-semibold mb-3">Card Settings</h3>
        <div className="flex items-center justify-between border-b py-2">
          <span className="flex items-center gap-2">
            <FaBell /> Transaction Alerts
          </span>
          <button
            onClick={toggleAlerts}
            className={`px-3 py-1 rounded text-white ${
              alertsEnabled ? "bg-green-600" : "bg-gray-400"
            }`}
          >
            {alertsEnabled ? "Enabled" : "Disabled"}
          </button>
        </div>
        <div className="flex items-center justify-between border-b py-2">
          <span>Spending Limit per Day</span>
          <span className="font-semibold">₦100,000</span>
        </div>
        <div className="flex items-center justify-between border-b py-2">
          <span>International Use</span>
          <span className="text-green-600">Enabled</span>
        </div>
      </div>

      {/* Transactions */}
      <div className="bg-white rounded shadow p-4">
        <h3 className="text-lg font-semibold mb-3">Recent Card Transactions</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">Date</th>
              <th className="text-left p-2">Merchant</th>
              <th className="text-left p-2">Amount</th>
              <th className="text-left p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {cardData.transactions.map((tx, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-2">{tx.date}</td>
                <td className="p-2">{tx.merchant}</td>
                <td className="p-2">{tx.amount}</td>
                <td
                  className={`p-2 text-sm font-semibold ${
                    tx.status === "Successful"
                      ? "text-green-700"
                      : "text-red-600"
                  }`}
                >
                  {tx.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for Card Statement */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg max-w-xl w-full p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-4 text-gray-500 hover:text-red-600"
            >
              <FaTimes size={18} />
            </button>
            <h2 className="text-xl font-semibold mb-4 w-[1000px]">Card Statements</h2>
            {/* <ul className="text-sm space-y-2">
              {cardData.transactions.map((tx, i) => (
                <li key={i} className="border-b pb-2">
                  <strong>{tx.date}</strong> - {tx.merchant} - {tx.amount} (
                  <span
                    className={
                      tx.status === "Successful"
                        ? "text-green-700"
                        : "text-red-600"
                    }
                  >
                    {tx.status}
                  </span>
                  )
                </li>
              ))}
            </ul> */}
 <div className="max-w-4xl mx-auto p-8 bg-white">
      {/* Header with illustration */}
      <div className="text-center mb-10">
        <div className="flex justify-center">
          <img
            src={banks}
            alt="Slide 3"
            className="w-[230px] h-[250px] object-cover rounded-xl"
          />
        </div>
      </div>

      {/* Main content */}
      <div className="bg-white shadow-lg rounded-lg p-8">
        {/* Header section */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-1">
              EvaRichy Bank
            </h1>
            <p className="text-gray-600">INVOICE #432</p>
          </div>
          <div className="text-right">
            <p className="text-gray-600 font-medium">DATE</p>
            <p className="text-gray-800 font-semibold">June 17, 2025</p>
          </div>
        </div>

        {/* Table */}
        <div className="border-t border-b border-gray-200 my-8">
          {/* Table header */}
          <div className="flex border-b border-gray-200 py-3 px-4 font-semibold text-gray-700 text-sm">
            <div className="w-2/3">DESCRIPTION</div>
            <div className="w-1/6 text-right">PRICE</div>
            <div className="w-1/6 text-right">TOTAL</div>
          </div>

          {/* Table row 1 - Monthly Service Fee */}
          <div className="flex border-b border-gray-100 py-4 px-4">
            <div className="w-2/3">
              <p className="font-semibold text-gray-800 mb-1">
                Personal Checking Account - Monthly Service Fee
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Standard monthly maintenance for your personal checking account.
              </p>
            </div>
            <div className="w-1/6 text-right font-semibold text-gray-800">
              $10.00
            </div>
            <div className="w-1/6 text-right font-semibold text-gray-800">
              $10.00
            </div>
          </div>

          {/* Table row 2 - ATM Fees */}
          <div className="flex border-b border-gray-100 py-4 px-4">
            <div className="w-2/3">
              <p className="font-semibold text-gray-800 mb-1">
                ATM Withdrawal Fees (Out-of-Network)
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Fees for using ATMs outside our bank network (5 transactions @
                $2.00 each).
              </p>
            </div>
            <div className="w-1/6 text-right font-semibold text-gray-800">
              $20.00
            </div>
            <div className="w-1/6 text-right font-semibold text-gray-800">
              $20.00
            </div>
          </div>
        </div>

        {/* Totals */}
        <div className="mt-8">
          <div className="flex justify-between py-2 px-4">
            <div className="font-semibold text-gray-700">SUBTOTAL</div>
            <div className="font-semibold text-gray-800">₦100,450</div>
          </div>
          <div className="flex justify-between py-2 px-4">
            <div className="font-semibold text-gray-700">TAXES</div>
            <div className="font-semibold text-gray-800">$5.00</div>
          </div>
          <div className="flex justify-between py-3 px-4 border-t-2 border-indigo-600 mt-2">
            <div className="font-bold text-lg text-gray-900">GRAND TOTAL</div>
            <div className="font-bold text-lg text-gray-900">$35.00</div>
          </div>
        </div>

        {/* Payment info and terms */}
        <div className="mt-10 space-y-6">
          {/* Account information */}
          <div className="flex items-start">
            <div className="text-2xl mr-3">💰</div>
            <div>
              <p className="font-bold text-gray-800 mb-2">
                ACCOUNT INFORMATION
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Account Holder:</span> John
                Smith
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">Account Number:</span> XXXX-7890
              </p>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="flex items-start">
            <div className="text-2xl mr-3">ℹ️</div>
            <div>
              <p className="font-bold text-gray-800 mb-2">
                IMPORTANT INFORMATION
              </p>
              <p className="text-sm text-gray-600 mb-2">
                Your monthly account statement is available in the mobile app or
                online banking.
              </p>
              <p className="text-sm text-gray-600">
                Avoid monthly fees by maintaining a $1,500 minimum balance or
                setting up direct deposit.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer line */}
      <div className="h-1 bg-gray-800 mt-8"></div>
    </div>          </div>
        </div>
      )}
    </Layout>
  );
};

export default CardManagement;
