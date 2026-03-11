import React, { useState, useEffect } from 'react';
import {
    Settings as SettingsIcon, Save, Shield, Bell, Monitor,
    Mail, Globe, ToggleLeft as Toggle, Power, Lock,
    Cpu, Activity, CheckCircle, AlertCircle, Users, Building2
} from 'lucide-react';
import AdminLayout from './AdminLayout';
import Button from '../components/shared/Button';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';

const API = 'http://localhost:5000/api/admin';

const AdminSettings = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [settings, setSettings] = useState({
        siteName: 'InternHub',
        contactEmail: 'admin@internhub.com',
        allowStudentRegistration: true,
        allowCompanyRegistration: true,
        maintenanceMode: false,
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState('');

    const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await fetch(`${API}/settings`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await res.json();
                if (data.success) {
                    setSettings(data.settings);
                }
            } catch { showToast('Sync Failure: Configuration stream'); }
            finally { setLoading(false); }
        };
        fetchSettings();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API}/settings`, {
                method: 'PATCH',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(settings)
            });
            const data = await res.json();
            if (data.success) {
                showToast('Protocol Updated Sucessfully');
            }
        } catch { showToast('Override failed: System lockdown'); }
        finally { setSaving(false); }
    };

    const SettingToggle = ({ label, description, value, onChange, icon: Icon }) => (
        <div className="flex items-center justify-between p-6 bg-slate-50/50 rounded-2xl border border-slate-100 hover:bg-white transition-all group">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 transition-colors">
                    <Icon size={20} />
                </div>
                <div>
                    <h4 className="text-sm font-black text-slate-800 tracking-tight">{label}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{description}</p>
                </div>
            </div>
            <button
                onClick={() => onChange(!value)}
                className={`w-12 h-6 rounded-full relative transition-all duration-300 ${value ? 'bg-indigo-600' : 'bg-slate-200'}`}
            >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm ${value ? 'left-7' : 'left-1'}`} />
            </button>
        </div>
    );

    const TabButton = ({ id, label, icon: Icon }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-3 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === id
                ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
        >
            <Icon size={14} />
            {label}
        </button>
    );

    if (loading) return (
        <AdminLayout>
            <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 animate-pulse">Scanning Core Configuration...</p>
            </div>
        </AdminLayout>
    );

    return (
        <AdminLayout>
            <div className="space-y-8 pb-10 max-w-5xl mx-auto">
                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">
                            <Cpu size={12} />
                            Global Controller
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">System <span className="text-indigo-600">Preferences</span></h2>
                    </div>
                    <Button
                        onClick={handleSave}
                        loading={saving}
                        variant="primary"
                        className="px-8 font-black text-[10px] uppercase tracking-widest shadow-xl shadow-indigo-600/30"
                        icon={Save}
                    >
                        Synchronize Global Settings
                    </Button>
                </header>

                {/* Tabs Navigation */}
                <div className="flex flex-wrap gap-2 p-1.5 bg-white border border-slate-100 rounded-[2rem] shadow-sm">
                    <TabButton id="general" label="Standard" icon={Globe} />
                    <TabButton id="access" label="Access Control" icon={Shield} />
                    <TabButton id="security" label="Cyber-Security" icon={Lock} />
                    <TabButton id="email" label="Communications" icon={Mail} />
                </div>

                {/* Content Area */}
                <Card className="p-10 border-none shadow-sm rounded-[3rem] bg-white relative overflow-hidden min-h-[500px]">
                    <div className="absolute top-10 right-10 text-slate-50 pointer-events-none">
                        <SettingsIcon size={120} />
                    </div>

                    {activeTab === 'general' && (
                        <div className="space-y-8 max-w-2xl relative z-10">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Standard Protocol</h3>
                                <p className="text-slate-400 text-xs font-bold leading-relaxed">Core identity and infrastructure parameters for the global node.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Platform Label</label>
                                    <input
                                        type="text"
                                        value={settings.siteName}
                                        onChange={e => setSettings({ ...settings, siteName: e.target.value })}
                                        className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Admin Uplink Email</label>
                                    <input
                                        type="email"
                                        value={settings.contactEmail}
                                        onChange={e => setSettings({ ...settings, contactEmail: e.target.value })}
                                        className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <SettingToggle
                                label="Maintenance Mode"
                                description="Force platform lockdown for system-wide updates."
                                icon={Power}
                                value={settings.maintenanceMode}
                                onChange={v => setSettings({ ...settings, maintenanceMode: v })}
                            />
                        </div>
                    )}

                    {activeTab === 'access' && (
                        <div className="space-y-8 max-w-2xl relative z-10">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Access Control</h3>
                                <p className="text-slate-400 text-xs font-bold leading-relaxed">Entry point authorization protocols for new network entities.</p>
                            </div>

                            <div className="space-y-4">
                                <SettingToggle
                                    label="Student Onboarding"
                                    description="Enable/Disable self-registration for student cohorts."
                                    icon={Users}
                                    value={settings.allowStudentRegistration}
                                    onChange={v => setSettings({ ...settings, allowStudentRegistration: v })}
                                />
                                <SettingToggle
                                    label="Enterprise Integration"
                                    description="Enable/Disable self-registration for corporate partners."
                                    icon={Building2}
                                    value={settings.allowCompanyRegistration}
                                    onChange={v => setSettings({ ...settings, allowCompanyRegistration: v })}
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="space-y-8 max-w-2xl relative z-10">
                            <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex items-start gap-4 mb-10">
                                <div className="p-3 bg-white rounded-2xl text-amber-500 shadow-sm">
                                    <Lock size={20} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-black text-amber-900 uppercase tracking-tight">Advanced Lockdown Controls</h4>
                                    <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mt-1">Deep security parameters are currently in read-only state.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { label: 'Encryption Protocol', val: 'AES-256-GCM', active: true },
                                    { label: 'Session Entropy', val: 'High-Freq', active: true },
                                    { label: 'Brute Force Shield', val: 'Active', active: true },
                                    { label: 'SSL Verification', val: 'Forced', active: true }
                                ].map(s => (
                                    <div key={s.label} className="p-5 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between">
                                        <div>
                                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
                                            <p className="text-xs font-black text-slate-900 mt-1">{s.val}</p>
                                        </div>
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'email' && (
                        <div className="space-y-8 max-w-2xl relative z-10">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Communication Flux</h3>
                                <p className="text-slate-400 text-xs font-bold leading-relaxed">SMTP and notification broadcast parameters for global alerts.</p>
                            </div>

                            <div className="p-8 bg-indigo-600 rounded-[2.5rem] text-white space-y-6 shadow-2xl shadow-indigo-600/30">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center border border-white/20">
                                        <Bell size={20} />
                                    </div>
                                    <h4 className="font-black text-lg tracking-tight">Active Broadcast Protocol</h4>
                                </div>
                                <p className="text-indigo-100/70 text-xs font-medium leading-relaxed italic">All system notifications are currently routed through the internal relay cluster at {settings.contactEmail}.</p>
                                <Button variant="ghost" className="text-white border-white/20 text-[10px] font-black uppercase tracking-widest w-full bg-white/5">
                                    Trigger Operational Test Burst
                                </Button>
                            </div>
                        </div>
                    )}
                </Card>
            </div>

            {/* Notifications */}
            {toast && (
                <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl animate-in slide-in-from-right duration-500 z-[100] border-l-4 border-indigo-500 flex items-center gap-3">
                    <CheckCircle size={16} className="text-indigo-400" />
                    {toast}
                </div>
            )}
        </AdminLayout>
    );
};

export default AdminSettings;
