import React, { useState, useEffect, useCallback } from 'react';
import {
  PlusCircle, Briefcase, Users,
  BarChart3, CheckCircle,
  Clock, ArrowUpRight, TrendingUp, Building2, Target, Calendar, Video
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import CompanySidebar from './CompanySidebar';
import Card from '../components/shared/Card';
import Button from '../components/shared/Button';
import Badge from '../components/shared/Badge';
import Table from '../components/shared/Table';

const API = 'http://localhost:5000/api/company';

const CompDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ activeInternships: 0, totalApplicants: 0, waitlistCount: 0, selectedCandidates: 0 });
  const [recentApplicants, setRecentApplicants] = useState([]);
  const [upcomingInterviews, setUpcomingInterviews] = useState([]);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) { navigate("/login"); return; }
      const headers = { Authorization: `Bearer ${token}` };
      const res = await axios.get(`${API}/dashboard`, { headers });
      if (res.data.success) {
        setStats(res.data.stats);
        setCompany(res.data.company);
        setRecentApplicants(res.data.recentApplicants || []);
        setUpcomingInterviews(res.data.upcomingInterviews || []);
      }
    } catch (err) {
      console.error("Dashboard fetch error", err);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => { fetchDashboard(); }, [fetchDashboard]);

  if (loading) {
    return (
      <div className="flex bg-slate-50 min-h-screen">
        <CompanySidebar />
        <div className="flex-grow flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg" />
          <p className="text-slate-400 font-bold text-sm animate-pulse">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Active Internships', value: stats.activeInternships, icon: Briefcase, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Total Applicants', value: stats.totalApplicants, icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Shortlisted', value: stats.waitlistCount, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Selected', value: stats.selectedCandidates, icon: CheckCircle, color: 'text-purple-600', bg: 'bg-purple-50' }
  ];

  const statusVariant = (status) => {
    switch (status) {
      case "Selected": return "success";
      case "Rejected": return "danger";
      case "Shortlisted": return "warning";
      case "Interview Scheduled": return "info";
      default: return "neutral";
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <CompanySidebar />

      <main className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
        <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">

          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
                <span className="w-8 h-[2px] bg-indigo-500" /> Recruiter Dashboard
              </div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">{company?.companyName || 'Recruiter'}</span>
              </h1>
              <p className="text-slate-500 font-medium mt-2">Manage your talent pipeline and internship programs.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" className="font-bold border border-slate-200" onClick={() => navigate('/company/analytics')}>
                Analytics
              </Button>
              <Button variant="primary" icon={PlusCircle} onClick={() => navigate('/company/post')} className="shadow-xl shadow-indigo-600/20">
                Post Internship
              </Button>
            </div>
          </header>

          {/* Profile Incomplete Banner */}
          {company && !company.profileCompleted && (
            <div className="bg-indigo-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -mr-48 -mt-48" />
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                <div className="w-20 h-20 bg-indigo-500/20 rounded-[2rem] flex items-center justify-center flex-shrink-0">
                  <Building2 size={40} className="text-indigo-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-black tracking-tight mb-2">Complete Your Company Profile</h3>
                  <p className="text-indigo-200 font-medium leading-relaxed max-w-xl">A complete profile builds trust with applicants and increases your visibility across the platform.</p>
                </div>
                <Button variant="white" size="lg" onClick={() => navigate('/company/settings')}>Complete Profile</Button>
              </div>
            </div>
          )}

          {/* KPI Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((s, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-700 opacity-50" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className={`w-14 h-14 rounded-[1.25rem] flex items-center justify-center ${s.bg} group-hover:scale-110 transition-transform duration-500`}>
                      <s.icon size={24} className={s.color} />
                    </div>
                    <ArrowUpRight size={20} className="text-slate-200 group-hover:text-indigo-200 transition-colors" />
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</p>
                  <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{s.value}</h4>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Applicants */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Recent Applicants</h3>
                <Link to="/company/applicants" className="text-sm font-black text-indigo-600 hover:text-indigo-800 flex items-center gap-2 group">
                  View All <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>

              <Table
                headers={[
                  { label: "Applicant" },
                  { label: "Internship" },
                  { label: "Status" },
                  { label: "Date", className: "text-right" }
                ]}
                data={recentApplicants}
                renderRow={(app) => (
                  <tr key={app._id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-black text-xs">
                          {app.student?.name?.charAt(0) || "S"}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 text-sm">{app.student?.name || app.student?.email?.split('@')[0] || "Anonymous"}</p>
                          <p className="text-[10px] font-bold text-slate-400">{app.student?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm font-bold text-slate-600">{app.internship?.title}</td>
                    <td className="px-6 py-5">
                      <Badge variant={statusVariant(app.status)} dot className="text-[9px] font-black uppercase">{app.status}</Badge>
                    </td>
                    <td className="px-6 py-5 text-right text-xs font-bold text-slate-400">
                      {new Date(app.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </td>
                  </tr>
                )}
                emptyMessage="No applicants yet. Post an internship to start receiving applications."
              />
            </div>

            {/* Sidebar Panel */}
            <div className="space-y-6">
              {/* Upcoming Interviews */}
              <Card title="Upcoming Interviews" subtitle="Scheduled sessions">
                <div className="mt-4 space-y-3">
                  {upcomingInterviews.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                        <Calendar size={24} className="text-slate-300" />
                      </div>
                      <p className="text-slate-400 font-bold text-sm">No upcoming interviews</p>
                    </div>
                  ) : (
                    upcomingInterviews.map(app => (
                      <div key={app._id} className="bg-slate-50 rounded-2xl p-4 space-y-1">
                        <p className="font-black text-sm text-slate-900">{app.student?.name}</p>
                        <p className="text-xs font-bold text-slate-400">{app.internship?.title}</p>
                        <div className="flex items-center gap-2 text-indigo-600 text-xs font-black mt-2">
                          <Video size={13} />
                          {new Date(app.interview?.date).toLocaleDateString('en-GB')} · {app.interview?.time}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CompDashboard;
