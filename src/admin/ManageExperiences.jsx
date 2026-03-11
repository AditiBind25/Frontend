import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Mail, User, Calendar, MessageSquare, Search, X, Activity, ShieldCheck } from 'lucide-react';
import AdminLayout from './AdminLayout';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Table from '../components/shared/Table';
import axios from 'axios';

const API = 'http://localhost:5000/api/admin';

const ManageExperiences = () => {
    const [experiences, setExperiences] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [toast, setToast] = useState('');

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(''), 3000);
    };

    const fetchExperiences = useCallback(async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get(`${API}/support`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.data.success) {
                setExperiences(res.data.data);
            }
        } catch (err) {
            console.error("Fetch Experiences Error:", err);
            showToast('Operational sync failure');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchExperiences(); }, [fetchExperiences]);

    const filteredExperiences = experiences.filter(e => 
        e.subject.toLowerCase().includes(search.toLowerCase()) ||
        e.message.toLowerCase().includes(search.toLowerCase()) ||
        (e.user?.name || '').toLowerCase().includes(search.toLowerCase()) ||
        (e.email || '').toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AdminLayout>
            <div className="space-y-8 pb-10">
                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-black text-purple-500 uppercase tracking-widest mb-1">
                            <Sparkles size={12} />
                            Community Stories
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">User <span className="text-purple-600">Experiences</span></h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="px-5 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Shared Stories</span>
                            <span className="text-lg font-black text-slate-900 leading-none">{experiences.length}</span>
                        </div>
                    </div>
                </header>

                {/* Search Row */}
                <div className="flex flex-col lg:flex-row items-center gap-4">
                    <div className="relative flex-1 w-full group">
                        <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Search user narratives..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-full pl-14 pr-12 py-3.5 rounded-2xl border border-slate-50 bg-white shadow-sm font-bold text-sm focus:ring-2 focus:ring-purple-500 outline-none transition-all placeholder:text-slate-300"
                        />
                        {search && (
                            <button onClick={() => setSearch('')} className="absolute right-5 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 rounded-lg text-slate-400">
                                <X size={14} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Experiences Table */}
                <Card className="p-0 overflow-hidden border-none shadow-sm rounded-[2rem] bg-white">
                    <Table
                        headers={[
                            { label: 'Reporter' },
                            { label: 'Experience Details' },
                            { label: 'Platform ID' },
                            { label: 'Date', className: 'text-right' }
                        ]}
                        data={filteredExperiences}
                        loading={loading}
                        renderRow={(exp) => (
                            <tr key={exp._id} className="hover:bg-slate-50 transition-colors group">
                                <td className="px-6 py-6 vertical-align-top">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-black group-hover:scale-110 duration-300">
                                            {(exp.user?.name || exp.email || 'E').charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-900 text-xs tracking-tight truncate max-w-[120px]">{exp.user?.name || 'External User'}</p>
                                            <p className="text-[10px] text-slate-400 font-bold truncate max-w-[120px]">{exp.email || exp.user?.email || 'No Email'}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-6">
                                    <h4 className="font-black text-slate-800 text-xs mb-1 tracking-tight">{exp.subject}</h4>
                                    <p className="text-[11px] text-slate-500 font-medium leading-relaxed max-w-lg italic">
                                        "{exp.message}"
                                    </p>
                                </td>
                                <td className="px-6 py-6">
                                    {exp.user ? (
                                        <Badge variant="info" dot className="font-black text-[7px] tracking-widest uppercase">Verified User</Badge>
                                    ) : (
                                        <Badge variant="neutral" className="font-black text-[7px] tracking-widest uppercase">Public Submission</Badge>
                                    )}
                                </td>
                                <td className="px-6 py-6 text-right font-bold text-slate-400 text-[10px] tracking-widest">
                                    {new Date(exp.createdAt).toLocaleDateString('en-GB')}
                                </td>
                            </tr>
                        )}
                        emptyMessage="No experience reports detected in the system archive."
                    />
                </Card>
            </div>

            {/* Notification */}
            {toast && (
                <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl animate-in slide-in-from-right duration-500 z-[100] border-l-4 border-purple-500 flex items-center gap-3">
                    <Activity size={16} className="text-purple-400" />
                    {toast}
                </div>
            )}
        </AdminLayout>
    );
};

export default ManageExperiences;
