import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, AreaChart, Area
} from 'recharts';
import {
    LayoutDashboard, Users, Briefcase, CheckCircle, TrendingUp,
    ArrowUpRight, ArrowDownRight, Target, Clock, AlertCircle
} from 'lucide-react';
import CompanySidebar from './CompanySidebar';
import Card from '../components/shared/Card';
import Button from '../components/shared/Button';

const CompAnalytics = () => {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState({
        stats: {
            totalInternships: 0,
            activeInternships: 0,
            totalApplications: 0,
            accepted: 0,
            rejected: 0,
            pending: 0
        },
        analytics: {
            appsPerInternship: [],
            monthlyApplications: [],
            acceptanceRate: 0,
            topInternship: null
        }
    });

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get("http://localhost:5000/api/company/analytics", {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setData(res.data);
            }
        } catch (error) {
            console.error("Fetch analytics error:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex bg-slate-50 min-h-screen">
                <CompanySidebar />
                <div className="flex-grow flex flex-col items-center justify-center gap-4">
                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg" />
                    <p className="text-slate-400 font-black uppercase tracking-widest text-xs animate-pulse">Synthesizing Market Data...</p>
                </div>
            </div>
        );
    }

    const statCards = [
        { label: 'Total Postings', value: data.stats.totalInternships, icon: Briefcase, color: 'text-indigo-600', bg: 'bg-indigo-50', change: '+12%' },
        { label: 'Total Applicants', value: data.stats.totalApplications, icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50', change: '+8%' },
        { label: 'Acceptance Rate', value: `${data.analytics.acceptanceRate}%`, icon: Target, color: 'text-purple-600', bg: 'bg-purple-50', change: 'Optimal' },
        { label: 'Pending Review', value: data.stats.pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', change: 'Action Required' }
    ];

    return (
        <div className="flex min-h-screen bg-slate-50">
            <CompanySidebar />
            <main className="flex-1 p-6 lg:p-10">
                <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
                                <span className="w-8 h-[2px] bg-indigo-500" />
                                Metric Intelligence
                            </div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                                Performance <span className="text-indigo-600">Analytics</span>
                            </h1>
                            <p className="text-slate-500 font-medium italic mt-2">Data-driven insights for your recruitment ecosystem.</p>
                        </div>
                    </div>


                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Applications Trend */}
                        <Card className="p-8 border-none shadow-xl bg-white rounded-[3rem]">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Talent Acquisition Trend</h3>
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Monthly Applicant Influx</p>
                                </div>
                                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                                    <TrendingUp size={20} />
                                </div>
                            </div>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={data.analytics.monthlyApplications}>
                                        <defs>
                                            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                                                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 800 }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 800 }} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 800 }}
                                        />
                                        <Area type="monotone" dataKey="count" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>

                        {/* Top Internships */}
                        <Card className="p-8 border-none shadow-xl bg-white rounded-[3rem]">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Top performing opportunities</h3>
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Application Volume by Role</p>
                                </div>
                                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                                    <Target size={20} />
                                </div>
                            </div>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={data.analytics.appsPerInternship} layout="vertical">
                                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                        <XAxis type="number" hide />
                                        <YAxis dataKey="title" type="category" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10, fontWeight: 800 }} width={120} />
                                        <Tooltip
                                            cursor={{ fill: '#f8fafc' }}
                                            contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 800 }}
                                        />
                                        <Bar dataKey="count" fill="#10b981" radius={[0, 10, 10, 0]} barSize={20} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default CompAnalytics;
