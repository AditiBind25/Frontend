import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CompanySidebar from "./CompanySidebar";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import Badge from "../components/shared/Badge";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Globe,
  Briefcase,
  FileText,
  Camera,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Building
} from "lucide-react";

const CompanyProfile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    companyName: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    logo: "",
    industry: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const res = await axios.get("http://localhost:5000/api/company/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.success && res.data.company) {
          setProfile(res.data.company);
        }
      } catch (err) {
        console.error("Profile fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
    if (success) setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/company/profile",
        profile,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        setSuccess(true);
        localStorage.setItem("profileCompleted", "true");
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex bg-slate-50 min-h-screen">
      <CompanySidebar />
      <div className="flex-grow flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg" />
        <p className="text-slate-400 font-black uppercase tracking-widest text-xs animate-pulse">Syncing Corporate Identity...</p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <CompanySidebar />

      <main className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
        <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">

          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
                <span className="w-8 h-[2px] bg-indigo-500" />
                Corporate Presence
              </div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                Entity <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Profile</span>
              </h1>
              <p className="text-slate-500 font-medium italic mt-2 max-w-lg">Manage your commercial identity, brand materials, and organizational descriptions.</p>
            </div>
            {success && (
              <Badge variant="success" dot className="px-6 py-3 font-black uppercase tracking-widest animate-in slide-in-from-right-10 duration-500 shadow-xl shadow-emerald-500/10 border-emerald-100">
                Data Synchronized
              </Badge>
            )}
          </header>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Visual Branding Section */}
            <Card
              title="Brand Identity"
              subtitle="Your visual commerce and logo assets"
              icon={Camera}
              className="p-2"
            >
              <div className="flex flex-col md:flex-row items-center gap-10 mt-6">
                <div className="relative group">
                  <div className="w-40 h-40 rounded-[2.5rem] bg-slate-50 border-4 border-white shadow-2xl overflow-hidden flex items-center justify-center transition-transform group-hover:scale-105 duration-500 ring-1 ring-slate-100">
                    {profile.logo ? (
                      <img src={profile.logo} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <Building size={48} className="text-slate-200" />
                    )}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-3 rounded-2xl shadow-2xl border-2 border-white cursor-pointer hover:bg-slate-900 transition-all duration-300 transform hover:rotate-12">
                    <Camera className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex-grow space-y-6 w-full">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Global Logo URL</label>
                    <div className="relative group">
                      <Globe size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                      <input
                        type="text"
                        name="logo"
                        placeholder="https://cdn.brand.com/logo-primary.svg"
                        value={profile.logo}
                        onChange={handleChange}
                        className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 px-2">
                    <Badge variant="info" className="text-[9px] uppercase tracking-widest bg-blue-50 text-blue-600">Pro Tip</Badge>
                    <p className="text-[11px] font-bold text-slate-400 italic">High-fidelity SVG or square PNG assets recommended for platform parity.</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Core Metadata */}
            <Card
              title="Registry Details"
              subtitle="Core commercial parameters and sector origin"
              icon={Building2}
              className="p-2"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Commercial Name</label>
                  <div className="relative group">
                    <Building2 size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="text"
                      name="companyName"
                      value={profile.companyName}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Registry Email (Locked)</label>
                  <div className="relative group opacity-60">
                    <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      name="email"
                      value={profile.email}
                      readOnly
                      className="w-full bg-slate-100 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-500 font-bold outline-none cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Business Hotline</label>
                  <div className="relative group">
                    <Phone size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="text"
                      name="phone"
                      placeholder="+91 22 4000 0000"
                      value={profile.phone}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Industry Sector</label>
                  <div className="relative group">
                    <Briefcase size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="text"
                      name="industry"
                      placeholder="Artificial Intelligence / SaaS"
                      value={profile.industry}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                      required
                    />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">HQ Intelligence / Physical Origin</label>
                  <div className="relative group">
                    <MapPin size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="text"
                      name="location"
                      placeholder="Silicon Valley, CA"
                      value={profile.location}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                      required
                    />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Global Domain</label>
                  <div className="relative group">
                    <Globe size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="url"
                      name="website"
                      placeholder="https://www.brand.com"
                      value={profile.website}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Narrative / Context */}
            <Card
              title="Organizational Narrative"
              subtitle="Mission statement and environmental culture"
              icon={FileText}
              className="p-2"
            >
              <div className="mt-6 space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Corporate Biography</label>
                <div className="relative group">
                  <FileText size={18} className="absolute left-5 top-6 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                  <textarea
                    name="description"
                    className="w-full bg-slate-50 border-none rounded-3xl py-6 pl-14 pr-6 text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm min-h-[200px]"
                    value={profile.description}
                    onChange={handleChange}
                    required
                    placeholder="Describe your organizational mission, culture, and what kind of talent you seek..."
                  />
                </div>
              </div>
            </Card>

            <div className="flex justify-end pt-6">
              <Button
                type="submit"
                disabled={saving}
                variant="primary"
                size="lg"
                className="px-16 shadow-2xl shadow-indigo-600/30 font-black"
                icon={saving ? Loader2 : ShieldCheck}
              >
                {saving ? "Commiting Changes..." : "Secure Identity"}
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default CompanyProfile;
