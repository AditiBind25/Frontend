import React, { useState, useEffect } from 'react';
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Legend
} from 'recharts';
import { TrendingUp, Users, Award, Building2, Calendar, ChevronDown, Filter, Zap, Activity, PieChart as PieIcon, BarChart3, Database, Globe } from 'lucide-react';
import AdminLayout from './AdminLayout';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';

const API = 'http://localhost:5000/api/admin';
const COLORS = ['#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const Analytics = () => {
    const [analytics, setAnalytics] = useState(null);
    const [growthData, setGrowthData] = useState([]);
    const [period, setPeriod] = useState('6months');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAllAnalytics = async () => {
            setLoading(true);
            try {
                const token = localStorage.getItem('token');

                // Fetch basic growth
                const growthRes = await fetch(`${API}/growth?period=${period}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const gData = await growthRes.json();
                if (gData.success) setGrowthData(gData.growthData);

                // Fetch deep analytics
                const deepRes = await fetch(`${API}/analytics`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const dData = await deepRes.json();
                if (dData.success) setAnalytics(dData.analytics);

            } catch (err) {
                setError('Network error in analytical stream');
            } finally {
                setLoading(false);
            }
        };
        fetchAllAnalytics();
    }, [period]);

    const filterOptions = [
        { label: 'Current Month', value: 'thisMonth' },
        { label: 'Last 6 Months', value: '6months' },
        { label: 'Annual Velocity', value: 'yearly' },
    ];

    if (loading && !analytics) return (
        <AdminLayout>
            <div className="h-[60vh] flex flex-col items-center justify-center gap-6">
                <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                <div className="text-center">
                    <p className="text-slate-900 font-black text-xl tracking-tight">Synchronizing Analytical Flux</p>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">Aggregating Global Metadata...</p>
                </div>
            </div>
        </AdminLayout>
    );

    return (
        <AdminLayout>
            <div className="space-y-8 pb-10">
                {/* Header Container */}
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">
                            <Database size={12} />
                            Platform Intelligence
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Growth <span className="text-indigo-600">Dynamics</span></h2>
                    </div>

                    <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl w-full lg:w-fit">
                        {filterOptions.map((opt) => (
                            <button
                                key={opt.value}
                                onClick={() => setPeriod(opt.value)}
                                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300
                                    ${period === opt.value
                                        ? 'bg-white text-indigo-600 shadow-sm'
                                        : 'text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Primary Growth Visualization */}
                <div className="grid grid-cols-1 gap-8">
                    <Card className="p-8 border-none shadow-sm rounded-[2.5rem] bg-white group relative overflow-hidden">
                        <div className="absolute top-8 right-8 text-slate-50 group-hover:text-indigo-50 transition-colors duration-500">
                            <TrendingUp size={80} />
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-lg font-black text-slate-900 tracking-tight mb-8 flex items-center gap-2">
                                <Activity size={18} className="text-indigo-500" />
                                Submission Trajectory
                            </h3>
                            <div className="h-[350px] w-full">
                                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                                    <AreaChart data={growthData}>
                                        <defs>
                                            <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15} />
                                                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                        <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#94a3b8', fontWeight: 900 }} axisLine={false} tickLine={false} dy={10} />
                                        <YAxis tick={{ fontSize: 9, fill: '#94a3b8', fontWeight: 900 }} axisLine={false} tickLine={false} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', fontWeight: 900, fontSize: '10px' }}
                                        />
                                        <Area type="monotone" dataKey="count" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorArea)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Secondary Visualization Row */}
                <div className="grid grid-cols-1 gap-8">
                    <Card className="p-8 border-none shadow-sm rounded-[2.5rem] bg-white group">
                        <h3 className="text-sm font-black text-slate-900 tracking-tight mb-8 flex items-center gap-2 uppercase tracking-[0.1em]">
                            <BarChart3 size={16} className="text-indigo-500" />
                            Pipeline Status distribution
                        </h3>
                        <div className="h-[250px] w-full">
                            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                                <BarChart data={analytics?.statusDistribution}>
                                    <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#94a3b8', fontWeight: 900 }} axisLine={false} tickLine={false} />
                                    <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                                        {analytics?.statusDistribution?.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Bar>
                                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Analytics;
