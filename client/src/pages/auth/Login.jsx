import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import useAuth from "../../hooks/useAuth";

function Login() {
  const navigate = useNavigate();
  const { login, getRedirectPathByRole } = useAuth();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validate = () => {
    if (!form.email.includes("@")) return "Enter a valid email.";
    if (form.password.length < 6) return "Password must be at least 6 characters.";
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validate();
    if (validation) {
      setError(validation);
      return;
    }

    try {
      setLoading(true);
      setError("");
      const result = await login(form.email, form.password);
      const destination = getRedirectPathByRole(result.role);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4 animate-fade-in">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl border border-gray-100 animate-slide-in-up relative">
        <Link to="/" className="absolute top-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-xl" title="Go back">
          ←
        </Link>
        <div className="text-center mb-6">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-indigo-500 text-xl shadow-lg mb-4">🔐</div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="mt-2 text-sm text-gray-600">Sign in to Smart Canteen AI</p>
        </div>

        <div className="mt-8 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-2">📧 Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase mb-2">🔑 Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-gray-50"
            />
          </div>
          <label className="flex items-center gap-3 text-sm text-gray-700 p-3 rounded-xl hover:bg-gray-50">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(event) => setForm((prev) => ({ ...prev, remember: event.target.checked }))}
              className="h-4 w-4 rounded border-gray-300 text-indigo-600"
            />
            Remember me
          </label>
        </div>

        {error && (
          <div className="mt-4 rounded-xl bg-red-50 border border-red-200 p-3 animate-slide-in-down">
            <p className="text-sm text-red-700 font-medium">❌ {error}</p>
          </div>
        )}

        <Button type="submit" className="mt-6 w-full py-3 text-base font-semibold" disabled={loading}>
          {loading ? "⏳ Signing in..." : "📝 Sign In"}
        </Button>

        <div className="mt-6 relative"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div><div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">or</span></div></div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account? <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-700">Create one</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;