import React, { useState } from "react";
import { Heart, Eye, EyeOff } from "lucide-react";
import { API } from "../api/mockApi";
import TopNav from "../components/TopNav"; // adjust path if needed
import "../style.css";
const SignUp = ({ onSuccess, onBack }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    role: "patient",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const submit = async () => {
    if (!form.name || !form.email || !form.password)
      return setError("Fill all fields");
    if (form.password !== form.confirm)
      return setError("Passwords do not match");
    if (form.password.length < 6) return setError("Password min 6 chars");
    setLoading(true);
    const res = await API.register(
      form.email,
      form.password,
      form.name,
      form.role
    );
    setLoading(false);
    res.success ? onSuccess(res.user, res.token) : setError(res.message);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="flex justify-center mb-4">
          <Heart className="w-10 h-10 text-indigo-600" />
        </div>
        <h1 className="text-2xl font-bold text-center mb-2">
          Join SilentCare AI
        </h1>
        <p className="text-center text-gray-600 mb-6 text-sm">
          Post-discharge monitoring + SilentCare
        </p>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <div className="grid grid-cols-2 gap-2">
            {["patient", "doctor"].map((r) => (
              <button
                key={r}
                onClick={() => setForm({ ...form, role: r })}
                className={`py-2 rounded-lg font-medium ${
                  form.role === r ? "bg-indigo-600 text-white" : "bg-gray-100"
                }`}
              >
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-2.5"
            >
              {showPass ? (
                <EyeOff className="w-5 h-5 text-gray-500" />
              ) : (
                <Eye className="w-5 h-5 text-gray-500" />
              )}
            </button>
          </div>
          <input
            type={showPass ? "text" : "password"}
            placeholder="Confirm Password"
            value={form.confirm}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded text-sm">
              {error}
            </div>
          )}
          <button
            type="button"
            onClick={submit}
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-indigo-400"
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
          <button
            type="button"
            onClick={onBack}
            className="w-full text-indigo-600 py-2 hover:bg-indigo-50 rounded-lg"
          >
            Already have account? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
