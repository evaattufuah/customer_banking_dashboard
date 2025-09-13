// src/pages/Settings.jsx
import React, { useState, useEffect } from "react";
import Layout from "../Layout";


import {
  getAuth,
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword,
} from "firebase/auth";
import { auth } from "./firebase/firebase"; 
import SideBar from "./SideBar";


import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaGlobe,
  FaBell,
  FaLock,
  FaHome,
  FaSave,
} from "react-icons/fa";

const Settings = () => {
  // Get current user
  const user = auth.currentUser;

  
  const [showModal, setShowModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);

  const getStored = (key, defaultValue) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch (e) {
      console.warn(`Error reading localStorage: ${key}`, e);
      return defaultValue;
    }
  };

  const [language, setLanguage] = useState(() =>
    getStored("userLanguage", "English")
  );
  const [theme, setTheme] = useState(() => getStored("userTheme", "Light"));
  const [notifications, setNotifications] = useState(() =>
    getStored("userNotifications", { email: true, sms: false, inApp: true })
  );
  const [twoFactorAuth, setTwoFactorAuth] = useState(() =>
    getStored("user2FA", false)
  );
  const [profilePhoto, setProfilePhoto] = useState(() =>
    getStored("userPhoto", null)
  );
  const [fullName, setFullName] = useState(() =>
    getStored("userFullName", "Alex Camila")
  );
  const [email, setEmail] = useState(() =>
    getStored("userEmail", user?.email || "user@example.com")
  );
  const [phone, setPhone] = useState(() =>
    getStored("userPhone", "+234 812 345 6789")
  );
  const [address, setAddress] = useState(() =>
    getStored("userAddress", "123 Main St, Lagos, Nigeria")
  );

  // Save to localStorage
  const saveToStorage = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Error saving to localStorage: ${key}`, e);
    }
  };

  // Toast helper
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfilePhoto(url);
      saveToStorage("userPhoto", url);
      showToast("Profile photo updated!");
    }
  };

  const handleUpdateProfile = () => {
    if (!fullName || !email) {
      showToast("Please fill in all required fields.");
      return;
    }
    saveToStorage("userFullName", fullName);
    saveToStorage("userEmail", email);
    saveToStorage("userPhone", phone);
    showToast("Profile updated!");
  };

  // Update address
  const handleUpdateAddress = () => {
    if (address.trim().length < 5) {
      showToast("Please enter a valid address.");
      return;
    }
    saveToStorage("userAddress", address);
    showToast("Address updated!");
  };

  // Change password handler
  const handleChangePassword = async () => {
    if (!user) {
      setError("No user is signed in.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword
      );
      await reauthenticateWithCredential(user, credential);

      if (newPassword !== confirmNewPassword) {
        setError("New passwords do not match.");
        setLoading(false);
        return;
      }

      if (newPassword.length < 6) {
        setError("Password must be at least 6 characters.");
        setLoading(false);
        return;
      }

      await updatePassword(user, newPassword);

      // Success
      setShowModal(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      showToast("Password changed successfully!");
    } catch (err) {
      console.error("Password change error:", err);
      const message =
        err.code === "auth/wrong-password"
          ? "❌ Current password is incorrect."
          : err.code === "auth/requires-recent-login"
          ? "🔐 For security, please log in again to change your password."
          : "❌ Failed to update password. Try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  // Sync to localStorage
  useEffect(() => saveToStorage("userLanguage", language), [language]);
  useEffect(() => saveToStorage("userTheme", theme), [theme]);
  useEffect(
    () => saveToStorage("userNotifications", notifications),
    [notifications]
  );
  useEffect(() => saveToStorage("user2FA", twoFactorAuth), [twoFactorAuth]);
  useEffect(() => saveToStorage("userFullName", fullName), [fullName]);
  useEffect(() => saveToStorage("userEmail", email), [email]);
  useEffect(() => saveToStorage("userPhone", phone), [phone]);
  useEffect(() => saveToStorage("userAddress", address), [address]);

  // Apply theme to body
  useEffect(() => {
    document.body.className = theme === "Dark" ? "dark-theme" : "light-theme";
  }, [theme]);

  return (
                <Layout>
    
    <div className="max-w-4xl mx-auto p-8 space-y-6 font-san min-h-screen">

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          {toast}
        </div>
      )}

      <h2 className="text-2xl font-bold text-gray-800 mb-2">Settings</h2>
      <p className="text-gray-500 mb-6">
        Manage your account, preferences, and security.
      </p>

      {/* Profile Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <FaUser /> Profile
        </h3>
        <div className="flex items-center gap-6">
          <img
            src={
              profilePhoto ||
              "https://via.placeholder.com/80/6366f1/FFFFFF?text=U"
            }
            alt="Profile"
            className="w-20 h-20 rounded-full border-4 border-indigo-100 object-cover"
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Change Photo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="text-sm text-gray-500"
            />
            <p className="text-xs text-gray-400 mt-1">JPG, PNG up to 5MB</p>
          </div>
        </div>
      </div>

      {/* Account Settings */}
      <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <FaUser /> Account Settings
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <button
          onClick={handleUpdateProfile}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          <FaSave /> Save Profile
        </button>
      </div>

      {/* Preferences */}
      <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <FaGlobe /> Preferences
        </h3>
        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-2">
              <span>Language:</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="ml-2 border p-1 rounded flex-1"
              >
                <option>English</option>
                <option>French</option>
                <option>Spanish</option>
                <option>Yoruba</option>
                <option>Hausa</option>
              </select>
            </label>
          </div>
          <div>
            <label className="flex items-center gap-2">
              <span>Theme:</span>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="ml-2 border p-1 rounded flex-1"
              >
                <option>Light</option>
                <option>Dark</option>
                <option>System</option>
              </select>
            </label>
            {theme === "Dark" && (
              <p className="text-sm text-gray-500 mt-1">
                ✨ Dark mode reduces eye strain at night.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <FaBell /> Notification Settings
        </h3>
        <div className="space-y-3">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={notifications.email}
              onChange={() =>
                setNotifications((prev) => ({ ...prev, email: !prev.email }))
              }
              className="w-4 h-4"
            />
            Email Alerts
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={notifications.sms}
              onChange={() =>
                setNotifications((prev) => ({ ...prev, sms: !prev.sms }))
              }
              className="w-4 h-4"
            />
            SMS Notifications
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={notifications.inApp}
              onChange={() =>
                setNotifications((prev) => ({ ...prev, inApp: !prev.inApp }))
              }
              className="w-4 h-4"
            />
            In-App Alerts
          </label>
        </div>
      </div>

      {/* Security */}
      <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <FaLock /> Security
        </h3>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={twoFactorAuth}
            onChange={() => setTwoFactorAuth(!twoFactorAuth)}
            className="w-4 h-4"
          />
          Enable Two-Factor Authentication (2FA)
        </label>
        <p className="text-sm text-gray-500">
          {twoFactorAuth
            ? "✅ 2FA is enabled."
            : "🔒 Add extra security to your account."}
        </p>
        <button
          type="button"
          onClick={() => {
            if (!user) {
              showToast("Please sign in first.");
              return;
            }
            setShowModal(true);
          }}
          className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Change Password
        </button>
      </div>

      {/* Address */}
      <div className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <FaHome /> Address
        </h3>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows="3"
          className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Enter your full residential address"
        ></textarea>
        <button
          onClick={handleUpdateAddress}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          <FaSave /> Save Address
        </button>
      </div>

      {/* Change Password Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md mx-4">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Change Password
            </h3>

            {error && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter current password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Enter new password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Confirm new password"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  setError("");
                  setCurrentPassword("");
                  setNewPassword("");
                  setConfirmNewPassword("");
                }}
                disabled={loading}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleChangePassword}
                disabled={loading}
                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-70 transition"
              >
                {loading ? "Updating..." : "Change Password"}
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
                  </Layout>
      
  );
};

export default Settings;
