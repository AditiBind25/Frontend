import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { User, Mail, Lock, ArrowRight, ShieldCheck, Building2, Sparkles, Smartphone, CheckCircle2, ChevronRight, XCircle, Loader2 } from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "student",
  });

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "password") {
      validatePassword(value);
    }
    setFormData({ ...formData, [name]: value });
  };

  /* ================= PASSWORD VALIDATION ================= */
  const validatePassword = (password) => {
    const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{6,}$/;
    if (!regex.test(password)) {
      setPasswordError("Password must be 6+ chars, include 1 number & 1 special character");
      return false;
    } else {
      setPasswordError("");
      return true;
    }
  };

  /* ================= SEND OTP ================= */
  const sendOtp = async () => {
    if (!formData.email) {
      toast.warning("Protocol Alert: Please provide an email address.");
      return;
    }
    setOtpLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Identity Check: OTP sent successfully.");
        setOtpSent(true);
      } else {
        toast.error(data.message || "Failed to initiate verification sequence.");
      }
    } catch (error) {
      toast.error("Critical: Master server communication timeout.");
    } finally {
      setOtpLoading(false);
    }
  };

  /* ================= VERIFY OTP ================= */
  const verifyOtp = async () => {
    if (!otp) {
      toast.warning("Verification Required: Enter the 6-digit signal.");
      return;
    }
    setOtpLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, otp }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success("Identity Confirmed: Email record verified.");
        setOtpVerified(true);
      } else {
        toast.error(data.message || "Verification segment invalid.");
      }
    } catch (error) {
      toast.error("Security Breach: Validation sequence rejected.");
    } finally {
      setOtpLoading(false);
    }
  };

  /* ================= REGISTER ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otpVerified) {
      toast.warning("Registration Blocked: Email verification incomplete.");
      return;
    }
    if (!validatePassword(formData.password)) {
      toast.warning("Security Protocol: Password strength insufficient.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success(`Deployment Successful: Registered as ${data.role}`);
        navigate("/login");
      } else {
        toast.error(data.message || "Account generation failed.");
      }
    } catch (error) {
      toast.error("Critical: Fatal exception during account generation.");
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
              Join the Network
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Account</span></h1>
            <p className="text-slate-500 font-medium mt-3 italic">Initialize your professional profile and recruitment dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* EMAIL */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  name="email"
                  type="email"
                  placeholder="name@company.com"
                  onChange={handleChange}
                  required
                  disabled={otpVerified}
                  className="w-full bg-slate-50/50 border-2 border-slate-100 rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-0 focus:border-indigo-500 focus:bg-white transition-all outline-none disabled:opacity-50"
                />
              </div>

              {!otpVerified && (
                <button
                  type="button"
                  onClick={sendOtp}
                  disabled={otpLoading}
                  className="w-full mt-3 py-3.5 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-slate-900/10 hover:shadow-slate-900/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  {otpLoading ? <Loader2 size={16} className="animate-spin text-indigo-400" /> : <ShieldCheck size={16} />}
                  {otpLoading ? "INITIALIZING..." : "VERIFY SIGNAL"}
                </button>
              )}
            </div>

            {/* OTP */}
            {otpSent && !otpVerified && (
              <div className="space-y-2 animate-in slide-in-from-top-4 duration-500">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Verification Signal</label>
                <div className="relative group">
                  <Smartphone size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                  <input
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-indigo-50 border-2 border-indigo-100 rounded-2xl py-4 pl-14 pr-6 text-indigo-900 font-black tracking-[0.5em] focus:ring-0 focus:border-indigo-500 transition-all outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={verifyOtp}
                  disabled={otpLoading}
                  className="w-full mt-2 py-3.5 bg-green-500 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-green-500/20 hover:shadow-green-500/30 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  {otpLoading ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                  CONFIRM IDENTITY
                </button>
              </div>
            )}

            {/* PASSWORD */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security Key</label>
              <div className="relative group">
                <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50/50 border-2 border-slate-100 rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-0 focus:border-indigo-500 focus:bg-white transition-all outline-none"
                />
              </div>
              {passwordError && (
                <p className="text-[10px] font-bold text-red-500 flex items-center gap-1 ml-1 leading-tight">
                  <XCircle size={10} /> {passwordError}
                </p>
              )}
            </div>

            {/* ROLE */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Account Protocol</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'student' })}
                  className={`py-4 rounded-2xl border-2 font-black transition-all flex flex-col items-center justify-center gap-2 ${formData.role === 'student' ? 'border-indigo-600 bg-indigo-50/50 text-indigo-600' : 'border-slate-100 text-slate-400 hover:border-slate-200'}`}
                >
                  <User size={20} />
                  <span className="text-[10px] uppercase tracking-widest">Student</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'company' })}
                  className={`py-4 rounded-2xl border-2 font-black transition-all flex flex-col items-center justify-center gap-2 ${formData.role === 'company' ? 'border-indigo-600 bg-indigo-50/50 text-indigo-600' : 'border-slate-100 text-slate-400 hover:border-slate-200'}`}
                >
                  <Building2 size={20} />
                  <span className="text-[10px] uppercase tracking-widest">Company</span>
                </button>
              </div>
            </div>

            {/* REGISTER BUTTON */}
            <button
              type="submit"
              disabled={loading || !otpVerified}
              className="w-full py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-[1.5rem] text-sm font-black uppercase tracking-widest shadow-2xl shadow-indigo-600/30 hover:shadow-indigo-600/50 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
              {loading ? "INITIALIZING ACCOUNT..." : "REGISTRATION"}
            </button>

            <p className="text-center text-slate-400 text-xs font-bold pt-4">
              Already indexed? <Link to="/login" className="text-indigo-600 hover:underline">Return to Terminal</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
