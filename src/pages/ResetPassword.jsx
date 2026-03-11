import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Lock, ArrowRight, ShieldCheck, Sparkles, Building2, Smartphone, CheckCircle2, ShieldAlert, Mail, KeyRound, Loader2 } from "lucide-react";

const ResetPassword = () => {
  const [formData, setFormData] = useState({
    email: localStorage.getItem("resetEmail") || "",
    otp: "",
    newPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        toast.success("Security Overhaul Complete: Password reset successful.");
        localStorage.removeItem("resetEmail");
        navigate("/login");
      } else {
        toast.error(data.message || "Validation segment invalid.");
      }
    } catch (error) {
      toast.error("Security Breach: Master server rejected reset sequence.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 font-['Inter',sans-serif]">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-100/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-100/50 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] p-10 md:p-14 shadow-2xl border border-white/50">
          <div className="mb-10 text-center">
            <div className="inline-flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-4">
              <span className="w-8 h-[2px] bg-indigo-500" />
              Security Protocol
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Recover <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Access</span></h1>
            <p className="text-slate-500 font-medium mt-3 italic">Establish a new security key to resume operational control.</p>
          </div>

          <form onSubmit={resetPassword} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 text-center block mb-4 italic">Confirm identity using the signal sent to your registry email.</label>
            </div>

            {/* EMAIL */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Registry Email</label>
              <div className="relative group">
                <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  name="email"
                  type="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-0 focus:border-indigo-500 transition-all outline-none"
                />
              </div>
            </div>

            {/* OTP */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Verification Signal</label>
              <div className="relative group">
                <Smartphone size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  name="otp"
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={formData.otp}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-black tracking-[0.5em] focus:ring-0 focus:border-indigo-500 transition-all outline-none"
                />
              </div>
            </div>

            {/* NEW PASSWORD */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">New Security Key</label>
              <div className="relative group">
                <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  name="newPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.newPassword}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-0 focus:border-indigo-500 transition-all outline-none"
                />
              </div>
            </div>

            {/* RESET BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-[1.5rem] text-sm font-black uppercase tracking-widest shadow-2xl shadow-indigo-600/30 hover:shadow-indigo-600/50 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <ShieldCheck size={18} />}
              {loading ? "INITIALIZING RESET..." : "Reset Password"}
            </button>

            <p className="text-center text-slate-400 text-xs font-bold pt-4">
              Return to <Link to="/login" className="text-indigo-600 hover:underline">LOGIN</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
