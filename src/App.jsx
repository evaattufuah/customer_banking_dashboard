import React from "react";
import SignUpForm from "./SignUpForm";
import LoginForm from "./LoginForm";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import Analytics from "./Analytics";
import UserManagement from "./UserManagement";
import ComplianceManagement from "./ComplianceManagement";
import FaqsManager from "./FaqsManager";
import CardManagement from "./CardManagement";
import Settings from "./Settings";
import View from "./View";
import SignOut from "./SignOut";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/signup" element={<SignUpForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/user_management" element={<UserManagement />} />
        <Route
          path="/compliance_management"
          element={<ComplianceManagement />}
        />
        <Route path="/faqs_manager" element={<FaqsManager />} />
        <Route path="/card_management" element={<CardManagement />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/view" element={<View />} />
        <Route path="/sign_out" element={<SignOut />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
