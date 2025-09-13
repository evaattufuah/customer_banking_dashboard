import React, { useState, useRef } from "react";
import { FaArrowUp, FaMoneyCheckAlt } from "react-icons/fa";
import { FaMoneyBillTransfer, FaSackDollar } from "react-icons/fa6";
import { GoNote } from "react-icons/go";
import { TbMobiledata } from "react-icons/tb";
import { HiOutlineBanknotes } from "react-icons/hi2";

const QuickActions = () => {
  const [activeItem, setActiveItem] = useState(null);
  const timerRef = useRef(null);

  const items = [
    "Transfer",
    "Pay bills",
    "Statement",
    "Mobile",
    "Top-up",
    "Subscription",
    "IPO",
  ];

  const itemDetails = {
    Transfer:
      "Send money instantly to your own accounts or to friends and family — anytime, anywhere.",
    "Pay bills":
      "Quickly settle bills for electricity, water, internet, and more in just a few taps.",
    Statement:
      "Easily review your transaction history and monthly account summaries.",
    Mobile: "Recharge airtime or buy data for any mobile network in seconds.",
    "Top-up":
      "Add funds to your wallet or linked accounts for smooth, uninterrupted banking.",
    Subscription:
      "Manage and pay for recurring services like Netflix, Spotify, and more — all in one place.",
    IPO: "Discover and invest in public offerings directly from your dashboard.",
  };

  const getIcon = (item) => {
    switch (item) {
      case "Transfer":
        return <FaMoneyBillTransfer className="text-blue-600" />;
      case "Pay bills":
        return <FaSackDollar className="text-pink-400" />;
      case "Statement":
        return <GoNote className="text-indigo-600" />;
      case "Mobile":
        return <TbMobiledata className="text-cyan-400" />;
      case "Top-up":
        return <HiOutlineBanknotes className="text-fuchsia-600" />;
      case "Subscription":
        return <FaMoneyCheckAlt className="text-teal-600" />;
      default:
        return <FaArrowUp className="text-orange-600" />;
    }
  };

  const handleMouseEnter = (item) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setActiveItem(item);
    }, 400); // Delay showing by 300ms
  };

  const handleMouseLeave = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setActiveItem(null);
    }, 300); // Delay hiding slightly
  };

  return (
    <div className="flex overflow-x-auto gap-10 bg-white p-3 w-full">
      {items.map((item) => (
        <div
          key={item}
          className="text-center w-full relative"
          onMouseEnter={() => handleMouseEnter(item)}
          onMouseLeave={handleMouseLeave}
        >
          {/* Icon Button */}
          <div className="w-14 h-14 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-300 flex items-center justify-center mx-auto mb-2 cursor-pointer shadow-sm">
            {getIcon(item)}
          </div>

          {/* Label */}
          <p className="text-sm font-semibold text-gray-800">{item}</p>

          {/* Dropdown Card */}
          {activeItem === item && (
            <div className="relative w-[280px] mt-8 pt-5 pb-6 px-5 text-base text-gray-800 bg-white rounded-xl shadow-lg transition-all duration-300 ease-in-out mx-auto z-20">
              {/* Gradient Top Border */}
              <div className="absolute top-0 left-0 w-full h-1 rounded-t-xl bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 z-10"></div>

              {/* Arrow Behind the Card */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-500 rotate-45 z-0"></div>

              {/* Content */}
              <p className="relative z-20">{itemDetails[item]}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default QuickActions;
