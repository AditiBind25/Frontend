import React, { useState, useEffect } from 'react';
import { Users, Building2, Briefcase, FileText, Clock, Ban, TrendingUp, ArrowUpRight, Trophy, Target, AlertCircle, Mail, Calendar, Activity, Zap } from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Legend
} from 'recharts';
import AdminLayout from './AdminLayout';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import Table from '../components/shared/Table';

const API = 'http://localhost:5000/api/admin';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const token = localStorage.getItem('token');
        const [overviewRes, analyticsRes] = await Promise.all([
          fetch(`${API}/overview`, { headers: { Authorization: `Bearer ${token}` } }),
          fetch(`${API}/analytics`, { headers: { Authorization: `Bearer ${token}` } })
        ]);

        const [overview, analyticsData] = await Promise.all([
          overviewRes.json(),
          analyticsRes.json()
        ]);

        if (overview.success && analyticsData.success) {
          setData(overview);
          setAnalytics(analyticsData.analytics);
        } else {
          setError('Platform intelligence stream interrupted');
        }
      } catch (err) {
        setError('Network error: Gateway timeout or connection lost');
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  const SkeletonCard = () => (
    <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm animate-pulse space-y-4">
      <div className="flex justify-between items-center">
        <div className="w-12 h-12 bg-slate-100 rounded-2xl" />
        <div className="w-10 h-5 bg-slate-100 rounded-full" />
      </div>
      <div className="space-y-2">
        <div className="w-12 h-2 bg-slate-50 rounded" />
        <div className="w-20 h-6 bg-slate-100 rounded-lg" />
      </div>
    </div>
  );

  if (loading) {
    return (
      <AdminLayout>
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-[350px] bg-white rounded-[2rem] animate-pulse" />
            <div className="h-[350px] bg-white rounded-[2rem] animate-pulse" />
          </div>
        </div>
      </AdminLayout>
    );
  }

  const stats = data?.stats;
  const statCards = stats ? [
    { label: 'Students', value: stats.totalStudents, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Companies', value: stats.totalCompanies, icon: Building2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Internships', value: stats.activeInternships, icon: Briefcase, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Applications', value: stats.totalApplications, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Pending', value: stats.pendingInternships, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Blocked', value: stats.blockedUsers, icon: Ban, color: 'text-red-600', bg: 'bg-red-50' },
  ] : [];

  return (
    <AdminLayout>
      <div className="space-y-8 pb-10">
        {/* Header - Compact & Premium */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">
              <Activity size={12} />
              Operational Intelligence
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">System <span className="text-indigo-600">Dashboard</span></h2>
          </div>
          <div className="flex items-center gap-3">
          </div>
        </header>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-xl flex items-center gap-4">
            <AlertCircle className="text-red-500 w-5 h-5 flex-shrink-0" />
            <p className="text-red-700 text-sm font-bold">{error}</p>
          </div>
        )}

        {/* Compact KPI Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {statCards.map((s, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${s.bg} transition-transform group-hover:scale-110`}>
                  <s.icon size={20} className={s.color} />
                </div>
              </div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{s.label}</p>
              <h4 className="text-2xl font-black text-slate-900 tracking-tighter">{s.value ?? '0'}</h4>
            </div>
          ))}
        </div>

        {/* Growth Charts - Dual Interaction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">Application Growth</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">Monthly Submissions</p>
              </div>
              <TrendingUp size={20} className="text-indigo-500" />
            </div>
            <div className="h-[280px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={analytics?.appsPerMonth || []}>
                  <defs>
                    <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 900 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 900 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', padding: '12px' }}
                    itemStyle={{ fontWeight: 900, fontSize: '11px' }}
                  />
                  <Area type="monotone" dataKey="count" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorApps)" name="Applications" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">User Acquisition</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">New Registrations</p>
              </div>
              <Users size={20} className="text-emerald-500" />
            </div>
            <div className="h-[280px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <BarChart data={analytics?.usersPerMonth || []}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 900 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 900 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', padding: '12px' }}
                    itemStyle={{ fontWeight: 900, fontSize: '11px' }}
                  />
                  <Bar dataKey="count" fill="#10b981" radius={[6, 6, 0, 0]} name="New Users" barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="space-y-6">
          <Card title="Talent Pulse" subtitle="Latest application influx" className="p-0 overflow-hidden border-none shadow-sm bg-white rounded-[2rem]">
            <Table
              headers={[{ label: 'Student' }, { label: 'Opportunity' }, { label: 'Status' }]}
              data={data?.recentApplications || []}
              renderRow={(app) => (
                <tr key={app._id} className="group hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-black text-[10px]">
                        {app.student?.name?.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 text-xs tracking-tight">{app.student?.name}</p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">{app.student?.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-600 text-xs truncate max-w-[150px]">{app.internship?.title}</td>
                  <td className="px-6 py-4">
                    <Badge variant={app.status === 'Selected' ? 'success' : 'info'} dot className="font-black text-[7px] tracking-widest">{app.status}</Badge>
                  </td>
                </tr>
              )}
            />
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
