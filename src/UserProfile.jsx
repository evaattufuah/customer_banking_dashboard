// src/components/UserProfile.jsx
import React, { useState, useEffect } from "react";

const UserProfile = () => {
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [fullName, setFullName] = useState("User");

  useEffect(() => {
    // Load from localStorage
    const storedPhoto = localStorage.getItem("userPhoto");
    const storedName = localStorage.getItem("userFullName");

    if (storedPhoto) setProfilePhoto(JSON.parse(storedPhoto));
    if (storedName) setFullName(JSON.parse(storedName));

    // 👇 Listen for changes in localStorage (real-time sync across tabs/pages)
    const handleStorageChange = () => {
      const updatedPhoto = localStorage.getItem("userPhoto");
      const updatedName = localStorage.getItem("userFullName");
      if (updatedPhoto) setProfilePhoto(JSON.parse(updatedPhoto));
      if (updatedName) setFullName(JSON.parse(updatedName));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <div className="flex items-center space-x-2">
      <img
        src={
          profilePhoto || "https://via.placeholder.com/40/6366f1/FFFFFF?text=U"
        }
        alt="User"
        className="w-8 h-8 rounded-full border-2 border-purple-500 object-cover"
      />
      <span className="text-gray-800 font-medium">{fullName}</span>
    </div>
  );
};

export default UserProfile;
