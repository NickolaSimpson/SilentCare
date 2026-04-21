// src/components/ForgotPassword.js
import React, { useState } from "react";
import { Heart } from "lucide-react";
import "../style.css";
export default function ForgotPassword({ onBack }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

    try {
      // TODO: Replace with real API call (e.g. Supabase or your backend)
      // await API.forgotPassword(email);

      // Simulate success for now
      await new Promise((resolve) => setTimeout(resolve, 1400));

      setMessage(
        `If an account exists for ${email}, a password reset link has been sent.`
      );
      setEmail("");
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="login-container bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="login-header text-center mb-6">
          <Heart className="login-heart mx-auto w-10 h-10 text-indigo-600" />
          <h1 className="login-title text-3xl font-bold mt-4">
            Reset Password
          </h1>
          <p className="login-subtitle text-gray-600 mt-2 text-sm">
            Enter your email to receive a reset link
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-xl"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-xl transition ${
              loading
                ? "bg-indigo-400 cursor-not-allowed text-white"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <div className="mt-6 p-4 bg-green-100 text-green-800 rounded-xl text-center">
            {message}
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 bg-red-100 text-red-800 rounded-xl text-center">
            {error}
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            onClick={onBack}
            className="text-indigo-600 hover:underline text-base font-medium"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}
