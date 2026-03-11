import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Briefcase, Award, Video, Hourglass, ArrowUpRight,
  Calendar, MapPin, Building2, CheckCircle2, Clock, UserCircle, Rocket, Sparkles
} from 'lucide-react';
import StudentLayout from "./StudentLayout";
import Card from "../components/shared/Card";
import Badge from "../components/shared/Badge";
import Button from "../components/shared/Button";
import Table from "../components/shared/Table";

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalApplied: 0,
    shortlisted: 0,
    interviews: 0,
    pending: 0,
    saved: 0
  });
  const [recentApps, setRecentApps] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const res = await axios.get("http://localhost:5000/api/student/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setStats(res.data.stats);
        setRecentApps(res.data.recentApplications);
        setProfile(res.data.profileSummary);
      } catch (err) {
        console.error("Dashboard Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate]);

  if (loading) return (
    <StudentLayout>
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg" />
        <p className="text-slate-400 font-black uppercase tracking-widest text-xs animate-pulse">Personalizing Your Experience...</p>
      </div>
    </StudentLayout>
  );

  const statCards = [
    { label: "Submitted", value: stats.totalApplied, icon: Briefcase, color: "primary" },
    { label: "Shortlisted", value: stats.shortlisted, icon: Award, color: "warning" },
    { label: "Interviews", value: stats.interviews, icon: Video, color: "info" },
    { label: "Saved", value: stats.saved, icon: CheckCircle2, color: "success" },
  ];

  const upcomingInterviews = recentApps.filter(app => app.status === "Interview Scheduled").slice(0, 3);

  return (
    <StudentLayout>
      <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">

        {/* Profile Completion Alert */}
        {!profile?.name && (
          <div className="bg-amber-50 border border-amber-200 rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm ring-4 ring-amber-500/5 animate-in zoom-in-95 duration-500">
            <div className="flex items-center gap-6 text-amber-800">
              <div className="w-16 h-16 bg-amber-100 rounded-[1.5rem] flex items-center justify-center flex-shrink-0">
                <UserCircle size={32} className="text-amber-600" />
              </div>
              <div>
                <p className="font-black text-xl tracking-tight">Your identity is hidden</p>
                <p className="text-amber-700 font-medium italic">Complete your profile to build credibility and attract top recruiters across the globe.</p>
              </div>
            </div>
            <Button variant="primary" size="lg" className="bg-amber-600 hover:bg-amber-700 shadow-amber-200" onClick={() => navigate('/student/profile')}>
              Finalize Identity
            </Button>
          </div>
        )}

        {/* Hero Experience */}
        <div className="relative overflow-hidden bg-slate-900 rounded-[3.5rem] p-10 md:p-16 text-white shadow-2xl shadow-indigo-600/10 group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -mr-48 -mt-48 group-hover:bg-indigo-600/30 transition-all duration-1000" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px] -ml-32 -mb-32" />

          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-black text-indigo-400 uppercase tracking-[0.3em] mb-4">
              <Sparkles size={16} />
              Student Command Center
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
              Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">{profile?.name || "Explorer"}</span>!
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed font-medium italic">
              Your profile is <span className="text-white font-black">{profile?.resumeStrength || 0}%</span> refined. Optimize your resume to stand out in the competitive talent marketplace.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" variant="primary" icon={Rocket} onClick={() => navigate('/student/search')}>
                Explore Opportunities
              </Button>
              <Button size="lg" variant="ghost" className="text-slate-300 hover:text-white hover:bg-white/5" onClick={() => navigate('/student/profile')}>
                Refine Resume
              </Button>
            </div>
          </div>
        </div>

        {/* Dynamic Metric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, i) => (
            <div key={i} className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
              <div className="flex items-center justify-between mb-8">
                <div className={`w-14 h-14 rounded-[1.25rem] flex items-center justify-center transition-transform group-hover:scale-110 duration-500 bg-slate-50`}>
                  <stat.icon size={24} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                </div>
                <ArrowUpRight size={20} className="text-slate-200 group-hover:text-indigo-200 transition-colors" />
              </div>
              <h4 className="text-3xl font-black text-slate-900 tracking-tighter mb-1">{stat.value}</h4>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Performance Tracking Table */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Application Pipeline</h3>
              <Link to="/student/status" className="text-sm font-black text-indigo-600 hover:text-indigo-800 flex items-center gap-2 group">
                Full History <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>

            <Table
              headers={[
                { label: "Internships" },
                { label: "Identity" },
                { label: "Status" },
                { label: "Date", className: "text-right" }
              ]}
              data={recentApps}
              renderRow={(app) => (
                <tr key={app._id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-6 font-black text-slate-900 tracking-tight">
                    {app.internship?.title}
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2 font-bold text-slate-600 text-sm italic">
                      <Building2 size={16} className="text-slate-300" />
                      {app.internship?.company?.companyName || "Anonymous"}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <Badge
                      variant={
                        app.status === 'Shortlisted' ? 'warning' :
                          app.status === 'Interview Scheduled' ? 'info' :
                            app.status === 'Selected' ? 'success' :
                              app.status === 'Rejected' ? 'danger' : 'neutral'
                      }
                      dot={app.status !== 'Applied'}
                    >
                      {app.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-6 text-right font-bold text-slate-400 text-xs tracking-widest">
                    {new Date(app.createdAt).toLocaleDateString('en-GB')}
                  </td>
                </tr>
              )}
              emptyMessage="Your pipeline is currently dormant. Initialize applications to begin."
            />
          </div>

          {/* Critical Events */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight px-2">Next Milestones</h3>
            <div className="space-y-4">
              {upcomingInterviews.length === 0 ? (
                <div className="bg-white p-10 rounded-[2.5rem] border-2 border-dashed border-slate-100 text-center flex flex-col items-center gap-4">
                  <div className="w-20 h-20 bg-slate-50 rounded-[1.5rem] flex items-center justify-center">
                    <Calendar size={32} className="text-slate-200" />
                  </div>
                  <p className="text-slate-400 font-bold italic text-sm">No critical milestones detected. Keep expanding your network.</p>
                </div>
              ) : (
                upcomingInterviews.map(app => (
                  <div key={app._id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-30 group-hover:bg-indigo-100 transition-colors" />
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h4 className="font-black text-slate-900 group-hover:text-indigo-600 transition-colors tracking-tight leading-tight">{app.internship?.company?.companyName || "Organization"}</h4>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{app.internship?.title}</p>
                        </div>
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-[1rem]">
                          <Video size={20} />
                        </div>
                      </div>
                      <div className="flex gap-4 pt-5 border-t border-slate-50 font-black text-[10px] uppercase tracking-widest text-slate-400">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-indigo-400" />
                          {new Date(app.interview?.date).toLocaleDateString('en-GB')}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-indigo-400" />
                          {app.interview?.time}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default Dashboard;
