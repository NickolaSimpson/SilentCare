import React, { useState } from "react";
import "./style.css";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import PatientDashboard from "./components/PatientDashboard";
import DoctorDashboard from "./components/DoctorDashboard";
import AdminDashboard from "./components/AdminDashboard";
import ForgotPassword from "./components/ForgotPassword"; // ← NEW IMPORT
import { Toaster } from "react-hot-toast";
export default function App() {
  const [view, setView] = useState("login");
  const [user, setUser] = useState(null);

  const handleLogin = (u, t) => {
    setUser(u);
    setView(u.role);
  };

  const handleLogout = () => {
    setUser(null);
    setView("login");
  };

  if (view === "signup")
    return <SignUp onSuccess={handleLogin} onBack={() => setView("login")} />;

  if (view === "login")
    return (
      <Login
        onLogin={handleLogin}
        onSignUp={() => setView("signup")}
        setView={setView} // ← pass setView so Login can use it
      />
    );
  <Toaster
    position="top-right"
    toastOptions={{
      duration: 7000,
      style: {
        maxWidth: "380px",
      },
    }}
  />;

  if (view === "forgot-password")
    return <ForgotPassword onBack={() => setView("login")} />;

  if (view === "patient")
    return <PatientDashboard user={user} onLogout={handleLogout} />;

  if (view === "doctor")
    return <DoctorDashboard user={user} onLogout={handleLogout} />;

  if (view === "admin")
    return <AdminDashboard user={user} onLogout={handleLogout} />;

  return null;
}
