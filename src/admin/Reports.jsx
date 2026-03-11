import React, { useState, useEffect, useCallback } from 'react';
import {
    Download, FileText, Users, Briefcase,
    Activity
} from 'lucide-react';
import AdminLayout from './AdminLayout';
import Button from '../components/shared/Button';
import Card from '../components/shared/Card';

const API = 'http://localhost:5000/api/admin';

const Reports = () => {
    const [exporting, setExporting] = useState(null); // 'users', 'internships', etc
    const [toast, setToast] = useState('');

    const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };


    const handleExport = async (type) => {
        setExporting(type);
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API}/reports/export?type=${type}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `internhub-${type}-report.csv`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            showToast(`Data Batch Downloaded: ${type}`);
        } catch { showToast('Export stream corrupted'); }
        finally { setExporting(null); }
    };

    const ExportCard = ({ title, type, description, icon: Icon, color }) => (
        <Card className="p-8 border-none shadow-sm rounded-[2.5rem] bg-white group hover:shadow-xl transition-all duration-500 overflow-hidden relative">
            <div className={`absolute -right-4 -top-4 w-32 h-32 rounded-full opacity-5 group-hover:opacity-10 transition-opacity duration-500 ${color}`} />
            <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 duration-500 border border-slate-50 ${color.replace('bg-', 'bg-opacity-10 text-').replace('text-', 'text-opacity-100')}`}>
                        <Icon size={24} />
                    </div>
                    <h4 className="text-xl font-black text-slate-800 tracking-tight mb-2">{title}</h4>
                    <p className="text-slate-400 text-xs font-bold leading-relaxed">{description}</p>
                </div>
                <div className="mt-8">
                    <Button
                        onClick={() => handleExport(type)}
                        loading={exporting === type}
                        variant="ghost"
                        className="w-full justify-between font-black text-[10px] uppercase tracking-widest bg-slate-50 border border-slate-100/50 hover:bg-slate-900 hover:text-white group/btn"
                    >
                        Initiate Download
                        <Download size={14} className="group-hover/btn:translate-y-0.5 transition-transform" />
                    </Button>
                </div>
            </div>
        </Card>
    );

    return (
        <AdminLayout>
            <div className="space-y-10 pb-10">
                {/* Header */}
                <header>
                    <div className="flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">
                        <FileText size={12} />
                        Data Extraction Hub
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">System <span className="text-indigo-600">Reporting</span></h2>
                </header>

                {/* Export Options Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ExportCard
                        title="User Directory"
                        type="users"
                        icon={Users}
                        description="Complete encrypted metadata of all authenticated students and partner companies."
                        color="bg-indigo-600"
                    />
                    <ExportCard
                        title="Internships"
                        type="internships"
                        icon={Briefcase}
                        description="Aggregated data on all active and archived internship opportunities platform-wide."
                        color="bg-emerald-600"
                    />
                    <ExportCard
                        title="Candidate Apply"
                        type="applications"
                        icon={Activity}
                        description="Full hiring funnel status reports including selection and rejection metrics."
                        color="bg-amber-600"
                    />
                </div>

            </div>

            {/* Notifications */}
            {toast && (
                <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl animate-in slide-in-from-right duration-500 z-[100] border-l-4 border-indigo-500 flex items-center gap-3">
                    <Activity size={16} className="text-indigo-400" />
                    {toast}
                </div>
            )}
        </AdminLayout>
    );
};

export default Reports;
