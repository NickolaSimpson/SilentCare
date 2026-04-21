import React, { useState } from "react";
import { Heart, Eye, EyeOff } from "lucide-react";
import { API } from "../api/mockApi";
import TopNav from "../components/TopNav"; // adjust path if needed
import "../style.css";
const Login = ({ onLogin, onSignUp, setView }) => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const submit = async () => {
    if (!email || !pass) return setError("Please fill all fields");
    setLoading(true);
    const res = await API.login(email, pass);
    setLoading(false);
    res.success ? onLogin(res.user, res.token) : setError(res.message);
  };

  return (
    <div className="login-wrapper min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="login-container bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="login-header text-center mb-6">
          <Heart className="login-heart mx-auto w-10 h-10 text-indigo-600" />
          <h1 className="login-title text-3xl font-bold mt-4">SilentCare </h1>
          <p className="login-subtitle text-gray-600 mt-2 text-sm">
            Healthcare that watches after you leave
          </p>
        </div>

        <div className="space-y-4">
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && submit()}
            className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-xl"
          />

          {/* Password with eye inside */}
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && submit()}
              className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-xl pr-16"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              {showPass ? (
                <EyeOff className="w-6 h-6 text-gray-500" />
              ) : (
                <Eye className="w-6 h-6 text-gray-500" />
              )}
            </button>
          </div>

          {/* Forgot password link – now switches to forgot-password view */}
          <div className="text-right mt-1">
            <button
              type="button"
              onClick={() => setView("forgot-password")}
              className="text-indigo-600 hover:text-indigo-800 text-base font-medium underline"
            >
              Forgot password? Reset here
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-3 rounded-xl text-center text-sm">
              {error}
            </div>
          )}

          {/* Buttons side by side + "Don't have an account?" text */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-6">
            <button
              onClick={submit}
              disabled={loading}
              className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold text-xl hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
            <div className="text-center sm:text-left text-base text-gray-600 whitespace-nowrap">
              Don't have an account?
              <button
                onClick={onSignUp}
                className="text-indigo-600 font-semibold hover:underline ml-2"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>

        {/* Demo accounts */}
        <div className="mt-10 text-center text-gray-600 text-sm space-y-1">
          <p className="font-semibold">Demo Accounts:</p>
          <p>Patient: patient@test.com / patient123</p>
          <p>Doctor: doctor@test.com / doctor123</p>
          <p>Admin: admin@test.com / admin123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
