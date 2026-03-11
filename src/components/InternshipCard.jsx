import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Building2, MapPin, Calendar, Clock, ArrowUpRight, ShieldCheck, Tag } from "lucide-react";

const typeStyles = {
  "Full-time": { bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-500" },
  "Part-time": { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-500" },
  "Remote": { bg: "bg-teal-50", text: "text-teal-700", dot: "bg-teal-500" },
};

const InternshipCard = ({ internship }) => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const { id, role, company, location, type, stipend, skills } = internship;

  const safeSkills = Array.isArray(skills)
    ? skills
    : typeof skills === "string"
      ? skills.split(",").map((s) => s.trim())
      : [];

  const badge = typeStyles[type] || typeStyles["Full-time"];

  const handleApply = (e) => {
    e.stopPropagation();
    const token = localStorage.getItem("token");
    if (!token) {
      toast.info("Authentication Required: Please login first to apply for this internship.");
      navigate("/login");
      return;
    }
    navigate(`/student/apply/${id}`);
  };

  return (
    <div
      className="bg-white rounded-3xl border border-slate-100 flex flex-col gap-4 cursor-pointer
        shadow-[0_4px_20px_rgba(15,23,42,0.06)]
        hover:shadow-[0_20px_50px_rgba(79,70,229,0.15)]
        hover:-translate-y-3
        transition-all duration-300"
      style={{ padding: isMobile ? "22px" : "28px" }}
      onClick={() => navigate(`/student/internship/${id}`)}
    >
      {/* Header */}
      <div className="flex justify-between items-start gap-3">
        <div
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center text-xl border border-slate-200 shadow-sm"
        >
          🏢
        </div>
        <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${badge.bg} ${badge.text}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
          {type}
        </span>
      </div>

      {/* Title */}
      <div>
        <h3 className="text-lg font-extrabold text-slate-900 leading-tight mb-1">
          {role}
        </h3>
        <p className="text-indigo-600 font-semibold text-sm">{company}</p>
      </div>

      {/* Info */}
      <div className={`grid gap-2 text-sm text-slate-500 ${isMobile ? "grid-cols-1" : "grid-cols-2"}`}>
        <span className="flex items-center gap-1.5">
          <span className="text-base">📍</span> {location}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="text-base">⏳</span> 3–6 Months
        </span>
      </div>

      {/* Skills */}
      <div className="flex gap-2 flex-wrap">
        {safeSkills.slice(0, 3).map((skill, i) => (
          <span
            key={i}
            className="text-xs px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div
        className={`mt-auto pt-4 border-t border-slate-100 flex ${isMobile ? "flex-col gap-3" : "items-center justify-between"}`}
      >
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-0.5">
            Expected Stipend
          </span>
          <span className="text-xl font-black text-slate-900">{stipend}</span>
        </div>

        <button
          type="button"
          onClick={handleApply}
          className={`px-5 py-2.5 rounded-xl font-bold text-sm text-white
            bg-gradient-to-r from-slate-900 to-indigo-800
            shadow-[0_4px_14px_rgba(15,23,42,0.2)]
            hover:shadow-[0_8px_24px_rgba(79,70,229,0.35)]
            hover:scale-105 active:scale-95
            transition-all duration-200
            ${isMobile ? "w-full" : ""}`}
        >
          Apply Now →
        </button>
      </div>
    </div>
  );
};

export default InternshipCard;
