import React from "react";
import banks from "./assets/image/banks.png"; 

const View = () => {
  return (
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
    </div>
  );
};

export default View;
