import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: formData.email,
          password: formData.password,
          role: role,
        }
      );

      if (res.data.user.role !== role) {
        toast.error(
          `You are registered as "${res.data.user.role}". Please login using correct role ❌`
        );
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success("Login successful ✅");

      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else if (res.data.user.role === "student") {
        navigate("/student/dashboard", { replace: true });
      } else if (res.data.user.role === "company") {
        navigate("/company/dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Wrong email, password or role ❌"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center font-['Inter',sans-serif] bg-gradient-to-br from-slate-50 via-indigo-50 to-slate-100 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-fade-in" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-fade-in" />
      <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-fade-in" />

      {/* Glassmorphism Login Card */}
      <div className="relative z-10 w-full max-w-md mx-4 animate-slide-up">
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-10 sm:p-12 shadow-[0_30px_70px_rgba(15,23,42,0.12)] border border-white/80">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-sm font-bold">IH</span>
              <span className="text-2xl font-black text-slate-900">Intern<span className="text-indigo-600">Hub</span></span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-1">Welcome Back</h2>
            <p className="text-slate-500 text-sm">Sign in to your account to continue</p>
          </div>

          {/* Role Selection */}
          <div className="mb-5">
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
              Login as
            </label>
            <div className="flex gap-2">
              {["student", "company", "admin"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all duration-200 border ${role === r
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200"
                    : "bg-white/60 text-slate-600 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50"
                    }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Email</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white/60 backdrop-blur-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Password</label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white/60 backdrop-blur-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="flex justify-end">
              <span
                className="text-indigo-600 text-sm font-semibold cursor-pointer hover:text-indigo-800 transition-colors"
                onClick={() => navigate("/forgot-password")}
              >
                Forgot Password?
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-slate-900 to-indigo-800 text-white rounded-xl font-bold text-base shadow-[0_15px_35px_rgba(15,23,42,0.25)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.35)] hover:translate-y-[-1px] active:translate-y-[1px] transition-all duration-200"
            >
              Sign In →
            </button>
          </form>

          <div className="text-center mt-6">
            <Link
              to="/register"
              className="text-indigo-600 font-semibold text-sm hover:text-indigo-800 transition-colors no-underline"
            >
              New to InternHub? <span className="underline">Create account</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
