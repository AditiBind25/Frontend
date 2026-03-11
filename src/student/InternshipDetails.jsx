import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  Building2, MapPin, Clock, Calendar,
  Award, ArrowLeft, ArrowRight, CheckCircle2,
  Globe, Info, Loader2, Briefcase
} from 'lucide-react';
import StudentLayout from "./StudentLayout";

const InternshipDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`http://localhost:5000/api/internships/details/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setInternship(res.data.internship || res.data);

        const appsRes = await axios.get("http://localhost:5000/api/student/applications", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const applied = appsRes.data.some(app => app.internship?._id === id);
        setHasApplied(applied);

      } catch (err) {
        console.error("Fetch Details Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return (
    <StudentLayout>
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
      </div>
    </StudentLayout>
  );

  if (!internship) return (
    <StudentLayout>
      <div className="text-center py-20 bg-white rounded-[2.5rem] border border-dashed border-slate-200">
        <h2 className="text-2xl font-bold text-slate-400 mb-4">Internship Not Found</h2>
        <Link to="/student/search" className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-lg shadow-indigo-100">
          Back to Search
        </Link>
      </div>
    </StudentLayout>
  );

  return (
    <StudentLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
        {/* Navigation */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 font-bold hover:text-indigo-600 transition-colors group"
        >
          <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-all">
            <ArrowLeft size={18} />
          </div>
          Back to Listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 md:p-12 relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                  <div className="flex items-center gap-5">
                    <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 font-bold overflow-hidden border border-indigo-100 flex-shrink-0">
                      {internship.company?.logo ? <img src={internship.company.logo} alt="logo" className="w-full h-full object-cover" /> : <Building2 size={32} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-1">{internship.company?.companyName || "Verified Organization"}</p>
                      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">{internship.title}</h1>
                    </div>
                  </div>
                  <div className={`px-5 py-2 rounded-2xl text-sm font-bold border ${internship.status === 'Open' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                    {internship.status || 'Active'}
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 text-slate-500 font-bold text-sm mb-12 border-b border-slate-50 pb-8">
                  <span className="flex items-center gap-2"><MapPin size={18} className="text-indigo-500" /> {internship.location}</span>
                  <span className="flex items-center gap-2"><Clock size={18} className="text-indigo-500" /> {internship.duration}</span>
                  <span className="flex items-center gap-2"><Award size={18} className="text-indigo-500" /> ₹ {internship.stipend} / month</span>
                  <span className="flex items-center gap-2"><Briefcase size={18} className="text-indigo-500" /> {internship.type}</span>
                </div>

                <div className="space-y-12">
                  <section className="space-y-4">
                    <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                      <Info size={22} className="text-indigo-500" /> About the Internship
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-wrap">
                      {internship.description}
                    </p>
                  </section>

                  <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="text-lg font-bold text-slate-800">Required Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {(Array.isArray(internship.skills) ? internship.skills : (internship.skills || '').split(',').filter(Boolean)).map(skill => (
                          <span key={skill} className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-sm font-bold border border-slate-100">
                            {skill.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-lg font-bold text-slate-800">Application Deadline</h4>
                      <div className="flex items-center gap-3 text-red-600 font-bold p-4 bg-red-50 rounded-2xl border border-red-100">
                        <Calendar size={20} />
                        <span>Apply before {new Date(internship.lastDate).toLocaleDateString('en-GB')}</span>
                      </div>
                    </div>
                  </section>

                  <div className="pt-8">
                    {hasApplied ? (
                      <div className="flex items-center justify-center gap-3 bg-emerald-600 text-white w-full py-5 rounded-[2rem] font-bold text-lg shadow-xl shadow-emerald-100">
                        <CheckCircle2 size={24} /> Already Applied
                      </div>
                    ) : (
                      <Link
                        to={`/student/apply/${id}`}
                        className={`flex items-center justify-center gap-3 w-full py-5 rounded-[2rem] font-bold text-lg shadow-xl transition-all active:scale-[0.98] ${internship.status === 'Closed' ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-slate-900 shadow-indigo-100'}`}
                      >
                        Submit Application <ArrowRight size={24} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-slate-300">
                <Building2 size={32} />
              </div>
              <h4 className="text-xl font-bold text-slate-800 mb-1">{internship.company?.companyName}</h4>
              <p className="text-sm font-bold text-indigo-600 flex items-center justify-center gap-1 mb-6">
                <Globe size={14} /> Official Hiring Partner
              </p>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                {internship.company?.description || "A verified organization on our platform committed to delivering high-quality internship experiences."}
              </p>
              <div className="p-5 bg-emerald-50 rounded-3xl border border-emerald-100">
                <p className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-widest mb-1">Status</p>
                <p className="text-emerald-700 font-bold text-sm">Actively Recruiting</p>
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white">
              <h4 className="text-lg font-bold mb-4">Application Tips 💡</h4>
              <ul className="space-y-4">
                {[
                  "Tailor your bio to match the job skills",
                  "Ensure your resume link is accessible",
                  "Briefly describe relevant projects"
                ].map((tip, i) => (
                  <li key={i} className="flex gap-3 text-sm font-medium text-slate-400">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full mt-1.5 flex-shrink-0"></span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default InternshipDetails;
