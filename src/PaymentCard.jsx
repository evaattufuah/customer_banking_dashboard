import React, { useState } from "react";
import { IoEye, IoEyeOff } from "react-icons/io5";

const PaymentCard = () => {
  const cardsData = [
    {
      cardType: "Payment Card",
      cardLogo: "VISA",
      cardNumber: "9867 1245 1239 ***",
      balance: "₦500,000.54",
      expirationDate: "08/22",
      bgColor: "bg-black",
      accentColor: "text-[#FFD700]",
    },
    {
      cardType: "Premium Card",
      cardLogo: "MASTERCARD",
      cardNumber: "4512 7896 3214 ***",
      balance: "₦894,200.00",
      expirationDate: "12/25",
      bgColor: "bg-emerald-800",
      accentColor: "text-emerald-200",
    },
    {
      cardType: "Business Card",
      cardLogo: "AMEX",
      cardNumber: "3789 4561 230 ***",
      balance: "₦150,248.00",
      expirationDate: "06/24",
      bgColor: "bg-orange-800",
      accentColor: "text-orange-300",
    },
  ];

  // init state once (use function form to be safe)
  const [visibleBalances, setVisibleBalances] = useState(() =>
    cardsData.map(() => true)
  );

  const toggleBalance = (index) => {
    console.log("toggle clicked:", index);
    setVisibleBalances((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  return (
    <div className="flex justify-center items-center p-4  w-[100%]">
      <div className="grid grid-cols-3 gap-6 w-full pl-6 ml-2">
        {cardsData.map((card, idx) => {
          const accentColor =
            card.accentColor ??
            (card.cardType === "Payment Card"
              ? "text-[#FFD700]"
              : "text-white");

          return (
            <div
              key={idx}
              className={`relative w-full max-w-xs p-4 ${card.bgColor} text-white rounded-xl shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              {/* Gradient overlay - does NOT capture pointer events */}
              <div className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none">
                <svg
                  className={`absolute inset-0 w-full h-full fill-current ${accentColor} opacity-20 pointer-events-none`}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  <circle cx="50" cy="50" r="50" />
                </svg>
              </div>

              {/* Content - sits above overlay */}
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-4">
                  <span
                    className={`text-xs font-semibold uppercase ${accentColor}`}
                  >
                    {card.cardType}
                  </span>
                  <span className={`text-lg font-bold ${accentColor}`}>
                    {card.cardLogo}
                  </span>
                </div>

                <p className="text-xl font-bold mb-4 tracking-wider">
                  {card.cardNumber}
                </p>

                {/* Balance + toggle button */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold">
                    {visibleBalances[idx] ? card.balance : "••••••"}
                  </span>

                  {/* button is better than clickable span */}
                  <button
                    type="button"
                    onClick={() => toggleBalance(idx)}
                    className="text-xl focus:outline-none"
                    aria-pressed={!visibleBalances[idx]}
                    aria-label={
                      visibleBalances[idx] ? "Hide balance" : "Show balance"
                    }
                  >
                    {visibleBalances[idx] ? <IoEye /> : <IoEyeOff />}
                  </button>
                </div>

                <div className="text-sm font-medium">{card.expirationDate}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PaymentCard;
