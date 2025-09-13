// src/pages/UserManagement.jsx
import React, { useState } from "react";
import Layout from "../Layout";

import UserProfile from "./UserProfile"; // adjust path

const CustomerProfileDashboard = () => {
  // State for profile data
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alex Camila",
    tier: "Tier 2",
    status: "Active",
    customerId: "CUST123456",
    bvn: "1234567801",
    accountNumber: "0001234567",
    nin: "12345678901",
    email: "richard.w@mail.com",
    phone: "+234 812 345 679",
    address: "123 Broad Street",
    gender: "Male",
    dob: "1980-03-12", // stored as YYYY-MM-DD for input
    maritalStatus: "Married",
    nextOfKinName: "Julia Williams",
    nextOfKinPhone: "+234 802 345 6789",
    relationship: "Spouse",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you could also send updated data to backend API
    alert("Profile updated successfully!");
  };

  const toggleEdit = () => {
    setIsEditing((prev) => !prev);
  };

  return (
    <>
      <Layout>
        <h2 className="text-2xl font-bold mb-4 ml-14">User Management</h2>

        <div className="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-sm mt-7 flex flex-col md:flex-row gap-6">
          {/* Left Profile Section */}

          <div className="w-full md:w-1/3 ">
            <UserProfile />

            <div className="flex gap-2 mt-2 ml-4">
              <span className="text-sm bg-purple-600 text-white px-2 py-1 rounded-md ml-3">
                {profile.tier}
              </span>
              <span className="text-sm bg-green-200 text-green-800 px-2 py-1 rounded-md ml-3">
                {profile.status}
              </span>
            </div>

            <div className="mt-6 text-left px-6">
              <h4 className="text-sm font-semibold mb-2">BASIC INFO</h4>
              <p className="text-sm mb-1">
                <strong>Customer ID:</strong>{" "}
                {isEditing ? (
                  <input
                    type="text"
                    name="customerId"
                    value={profile.customerId}
                    onChange={handleInputChange}
                    className="border-b border-gray-300 focus:border-blue-500 outline-none"
                  />
                ) : (
                  profile.customerId
                )}
              </p>
              <p className="text-sm mb-1">
                <strong>BVN:</strong>{" "}
                {isEditing ? (
                  <input
                    type="text"
                    name="bvn"
                    value={profile.bvn}
                    onChange={handleInputChange}
                    className="border-b border-gray-300 focus:border-blue-500 outline-none"
                  />
                ) : (
                  profile.bvn
                )}
              </p>
              <p className="text-sm mb-1">
                <strong>Account Number:</strong>{" "}
                {isEditing ? (
                  <input
                    type="text"
                    name="accountNumber"
                    value={profile.accountNumber}
                    onChange={handleInputChange}
                    className="border-b border-gray-300 focus:border-blue-500 outline-none"
                  />
                ) : (
                  profile.accountNumber
                )}
              </p>
              <p className="text-sm mb-1">
                <strong>NIN:</strong>{" "}
                {isEditing ? (
                  <input
                    type="text"
                    name="nin"
                    value={profile.nin}
                    onChange={handleInputChange}
                    className="border-b border-gray-300 focus:border-blue-500 outline-none"
                  />
                ) : (
                  profile.nin
                )}
              </p>
            </div>
          </div>

          {/* Right Info Section */}

          <div className="w-full md:w-2/3 space-y-4">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-semibold">BASIC INFO</h3>
              <button
                onClick={toggleEdit}
                className="text-sm text-blue-600 border border-blue-600 px-3 py-1 rounded hover:bg-blue-600 hover:text-white transition"
              >
                {isEditing ? "❌ Cancel" : "✏️ Edit Profile"}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Customer ID</p>
                <p className="font-medium">
                  {isEditing ? (
                    <input
                      type="text"
                      name="customerId"
                      value={profile.customerId}
                      onChange={handleInputChange}
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    profile.customerId
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">BVN</p>
                <p className="font-medium">
                  {isEditing ? (
                    <input
                      type="text"
                      name="bvn"
                      value={profile.bvn}
                      onChange={handleInputChange}
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    profile.bvn
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Account Number</p>
                <p className="font-medium">
                  {isEditing ? (
                    <input
                      type="text"
                      name="accountNumber"
                      value={profile.accountNumber}
                      onChange={handleInputChange}
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    profile.accountNumber
                  )}
                </p>
              </div>
            </div>

            <hr />

            <h3 className="text-lg font-semibold">CONTACT INFO</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Email Address</p>
                <p className="font-medium">
                  {isEditing ? (
                    <input
                      type="email"
                      name="email"
                      value={profile.email}
                      onChange={handleInputChange}
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    profile.email
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone Number</p>
                <p className="font-medium">
                  {isEditing ? (
                    <input
                      type="tel"
                      name="phone"
                      value={profile.phone}
                      onChange={handleInputChange}
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    profile.phone
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">NIN</p>
                <p className="font-medium">
                  {isEditing ? (
                    <input
                      type="text"
                      name="nin"
                      value={profile.nin}
                      onChange={handleInputChange}
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    profile.nin
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Residential Address</p>
                <p className="font-medium">
                  {isEditing ? (
                    <input
                      type="text"
                      name="address"
                      value={profile.address}
                      onChange={handleInputChange}
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    profile.address
                  )}
                </p>
              </div>
            </div>

            <hr />

            <h3 className="text-lg font-semibold">PERSONAL DETAILS</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Gender</p>
                <p className="font-medium">
                  {isEditing ? (
                    <select
                      name="gender"
                      value={profile.gender}
                      onChange={handleInputChange}
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none bg-transparent"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : (
                    profile.gender
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Date of Birth</p>
                <p className="font-medium">
                  {isEditing ? (
                    <input
                      type="date"
                      name="dob"
                      value={profile.dob}
                      onChange={handleInputChange}
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none"
                    />
                  ) : (
                    new Date(profile.dob).toLocaleDateString()
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Marital Status</p>
                <p className="font-medium">
                  {isEditing ? (
                    <select
                      name="maritalStatus"
                      value={profile.maritalStatus}
                      onChange={handleInputChange}
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none bg-transparent"
                    >
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                      <option value="Divorced">Divorced</option>
                      <option value="Widowed">Widowed</option>
                    </select>
                  ) : (
                    profile.maritalStatus
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Next of Kin</p>
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      name="nextOfKinName"
                      value={profile.nextOfKinName}
                      onChange={handleInputChange}
                      placeholder="Name"
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none mb-1"
                    />
                    <input
                      type="tel"
                      name="nextOfKinPhone"
                      value={profile.nextOfKinPhone}
                      onChange={handleInputChange}
                      placeholder="Phone"
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none mb-1"
                    />
                    <input
                      type="text"
                      name="relationship"
                      value={profile.relationship}
                      onChange={handleInputChange}
                      placeholder="Relationship"
                      className="w-full border-b border-gray-300 focus:border-blue-500 outline-none"
                    />
                  </>
                ) : (
                  <>
                    <p className="font-medium">{profile.nextOfKinName}</p>
                    <p className="font-medium">{profile.nextOfKinPhone}</p>
                    <p className="font-medium">{profile.relationship}</p>
                  </>
                )}
              </div>
            </div>

            {/* Save Button (only shown when editing) */}
            {isEditing && (
              <div className="mt-6">
                <button
                  onClick={handleSave}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default CustomerProfileDashboard;
