import React from "react";
import "./Marquee.css"; // import the CSS file

const DashboardMarquee = () => {
  return (
    <div className="overflow-hidden whitespace-nowrap  text-black py-3">
      <div className="marquee inline-block">
        <span className="mx-8">👋 Welcome back,Alex!</span>
        <span className="mx-8">💸 Your savings grew by ₦12,500 this month</span>
        <span className="mx-8">📥 3 new transactions received</span>
        <span className="mx-8">📊 Your investment portfolio is up 14% 🚀</span>
        <span className="mx-8">
          🎯 Public Offer coming soon — exclusive access awaits!
        </span>
      </div>
    </div>
  );
};

export default DashboardMarquee;
