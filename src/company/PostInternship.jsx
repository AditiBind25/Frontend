import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import CompanySidebar from "./CompanySidebar";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import {
  PlusCircle,
  Briefcase,
  MapPin,
  Clock,
  Code,
  Calendar,
  IndianRupee,
  FileText,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Rocket
} from "lucide-react";

const PostInternship = () => {
  const navigate = useNavigate();
  const [internship, setInternship] = useState({
    title: "",
    type: "Remote",
    duration: "",
    stipend: "",
    skills: "",
    location: "",
    description: "",
    lastDate: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setInternship({
      ...internship,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/internships/create",
        internship,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        toast.success("Deployment Successful: Internship live in registry.");
        navigate("/company/manage");
      }
    } catch (error) {
      console.error("Post Internship Error:", error);
      toast.error(error.response?.data?.message || "Failed to post internship. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <CompanySidebar />

      <main className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
        <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">

          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
                <span className="w-8 h-[2px] bg-indigo-500" />
                Talent Acquisition
              </div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                Launch <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Opportunity</span>
              </h1>
              <p className="text-slate-500 font-medium italic mt-2 max-w-xl">Initialize new recruitment protocols by defining technical requirements and operational scopes.</p>
            </div>
            <Button variant="ghost" className="font-bold border border-slate-200" onClick={() => navigate('/company/manage')}>
              Active Index
            </Button>
          </header>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Essential Details */}
            <Card
              title="Role Specification"
              subtitle="Primary parameters and logistical constraints"
              icon={Briefcase}
              className="p-2"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                <div className="md:col-span-2 space-y-3">
                  <FormLabel label="Internship Title" icon={Briefcase} />
                  <div className="relative group">
                    <Briefcase size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="text"
                      name="title"
                      placeholder="e.g. Senior Frontend Architect / Product Design Intern"
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                      value={internship.title}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <FormLabel label="Deployment Type" icon={MapPin} />
                  <div className="relative group">
                    <MapPin size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors z-10" />
                    <select
                      name="type"
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm appearance-none"
                      value={internship.type}
                      onChange={handleChange}
                      required
                    >
                      <option value="Remote">Remote Protocol</option>
                      <option value="Onsite">Onsite Presence</option>
                      <option value="Hybrid">Hybrid Model</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <FormLabel label="Stipend (Monthly)" icon={IndianRupee} />
                  <div className="relative group">
                    <IndianRupee size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="text"
                      name="stipend"
                      placeholder="e.g. 15,000 - 25,000"
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                      value={internship.stipend}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <FormLabel label="Commitment Duration" icon={Clock} />
                  <div className="relative group">
                    <Clock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="text"
                      name="duration"
                      placeholder="e.g. 6 Months"
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                      value={internship.duration}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <FormLabel label="Registry Deadline" icon={Calendar} />
                  <div className="relative group">
                    <Calendar size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="date"
                      name="lastDate"
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                      value={internship.lastDate}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-3">
                  <FormLabel label="Industrial Coordinates" icon={MapPin} />
                  <div className="relative group">
                    <MapPin size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="text"
                      name="location"
                      placeholder="e.g. Bangalore, India (or 'Global Network' for Remote)"
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                      value={internship.location}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Technical Scope */}
            <Card
              title="Technical Strategy"
              subtitle="Required competencies and mission description"
              icon={Code}
              className="p-2"
            >
              <div className="space-y-8 mt-6">
                <div className="space-y-3">
                  <FormLabel label="Technological Stack" icon={Code} />
                  <div className="relative group">
                    <Code size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      type="text"
                      name="skills"
                      placeholder="e.g. React, Node.js, TensorFlow, AWS (comma separated)"
                      className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                      value={internship.skills}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <FormLabel label="Mission Brief" icon={FileText} />
                  <div className="relative group">
                    <FileText size={18} className="absolute left-5 top-6 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <textarea
                      name="description"
                      placeholder="Detail the technical responsibilities, mentorship structure, and organizational impact..."
                      className="w-full bg-slate-50 border-none rounded-3xl py-6 pl-14 pr-6 text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm min-h-[250px]"
                      value={internship.description}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Action Bar */}
            <div className="flex items-center justify-end gap-6 pt-6">
              <button
                type="button"
                onClick={() => navigate("/company/manage")}
                className="text-sm font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors"
              >
                Abort Operation
              </button>
              <Button
                type="submit"
                disabled={loading}
                variant="primary"
                size="lg"
                className="px-16 shadow-2xl shadow-indigo-600/30 font-black"
                icon={loading ? Loader2 : Rocket}
              >
                {loading ? "Initializing Deployment..." : "Execute Posting"}
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

const FormLabel = ({ label, icon: Icon }) => (
  <label className="flex items-center gap-2 mb-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
    <Icon size={12} className="text-slate-300" />
    {label}
  </label>
);

export default PostInternship;
