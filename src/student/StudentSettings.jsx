import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
    Lock, Bell, Eye, EyeOff, Mail, Shield, Save,
    CheckCircle, AlertTriangle, ChevronRight, User
} from 'lucide-react';
import StudentLayout from './StudentLayout';

const API = 'http://localhost:5000/api/student';

const Toggle = ({ checked, onChange }) => (
    <button
        onClick={() => onChange(!checked)}
        className={`w-12 h-6 rounded-full relative transition-all duration-300 ${checked ? 'bg-indigo-600' : 'bg-slate-200'}`}
    >
        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow ${checked ? 'left-7' : 'left-1'}`} />
    </button>
);

const StudentSettings = () => {
    const [activeTab, setActiveTab] = useState('security');
    const [loading, setLoading] = useState(false);
    const [prefLoading, setPrefLoading] = useState(true);
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);

    const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [emailForm, setEmailForm] = useState({ email: '' });
    const [prefs, setPrefs] = useState({ notifications: true, privateProfile: false });

    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    useEffect(() => {
        const fetchPrefs = async () => {
            try {
                const res = await axios.get(`${API}/profile`, { headers });
                const p = res.data;
                setPrefs({
                    notifications: p.emailNotifications !== false,
                    privateProfile: p.privateProfile || false
                });
                setEmailForm({ email: p.email || '' });
            } catch { /* use defaults */ }
            finally { setPrefLoading(false); }
        };
        fetchPrefs();
    }, []);

    const handlePassword = async (e) => {
        e.preventDefault();
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }
        if (passwordForm.newPassword.length < 6) {
            toast.error('Password must be at least 6 characters');
            return;
        }
        setLoading(true);
        try {
            await axios.put(`${API}/settings`, {
                type: 'password',
                currentPassword: passwordForm.currentPassword,
                newPassword: passwordForm.newPassword
            }, { headers });
            toast.success('Password updated successfully!');
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Password update failed');
        } finally { setLoading(false); }
    };

    const handleEmail = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.put(`${API}/settings`, { type: 'email', email: emailForm.email }, { headers });
            toast.success('Email updated successfully!');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Email update failed');
        } finally { setLoading(false); }
    };

    const handlePrefs = async () => {
        setLoading(true);
        try {
            await axios.put(`${API}/settings`, {
                type: 'preferences',
                notifications: prefs.notifications,
                privateProfile: prefs.privateProfile
            }, { headers });
            toast.success('Preferences saved!');
        } catch { toast.error('Failed to save preferences'); }
        finally { setLoading(false); }
    };

    const tabs = [
        { id: 'security', label: 'Security', icon: Lock },
        { id: 'email', label: 'Email', icon: Mail },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'privacy', label: 'Privacy', icon: Shield },
    ];

    return (
        <StudentLayout>
            <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Account Settings</h2>
                    <p className="text-slate-500 font-medium mt-1">Manage your account security, email, and preferences</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Tab Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-3 space-y-1">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:bg-slate-50'}`}
                                >
                                    <tab.icon size={18} />
                                    {tab.label}
                                    {activeTab !== tab.id && <ChevronRight size={16} className="ml-auto text-slate-300" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="lg:col-span-3">
                        {/* Security - Password */}
                        {activeTab === 'security' && (
                            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                                        <Lock size={22} className="text-indigo-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900">Change Password</h3>
                                        <p className="text-slate-400 text-sm font-medium">Use a strong, unique password</p>
                                    </div>
                                </div>
                                <form onSubmit={handlePassword} className="space-y-5 max-w-md">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Current Password</label>
                                        <div className="relative">
                                            <input
                                                type={showCurrent ? 'text' : 'password'}
                                                required
                                                value={passwordForm.currentPassword}
                                                onChange={e => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                                                className="w-full px-5 py-3.5 bg-slate-50 rounded-2xl border border-slate-100 font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none pr-12"
                                                placeholder="Enter current password"
                                            />
                                            <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                                {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">New Password</label>
                                        <div className="relative">
                                            <input
                                                type={showNew ? 'text' : 'password'}
                                                required
                                                value={passwordForm.newPassword}
                                                onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                                                className="w-full px-5 py-3.5 bg-slate-50 rounded-2xl border border-slate-100 font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none pr-12"
                                                placeholder="Minimum 6 characters"
                                            />
                                            <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                                {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Confirm New Password</label>
                                        <input
                                            type="password"
                                            required
                                            value={passwordForm.confirmPassword}
                                            onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                                            className="w-full px-5 py-3.5 bg-slate-50 rounded-2xl border border-slate-100 font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                                            placeholder="Repeat new password"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-indigo-600 text-white py-3.5 rounded-2xl font-black text-sm shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                                    >
                                        {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Save size={18} /> Update Password</>}
                                    </button>
                                </form>
                            </div>
                        )}

                        {/* Email */}
                        {activeTab === 'email' && (
                            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                                        <Mail size={22} className="text-indigo-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900">Update Email</h3>
                                        <p className="text-slate-400 text-sm font-medium">Change your account email address</p>
                                    </div>
                                </div>
                                <form onSubmit={handleEmail} className="space-y-5 max-w-md">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">New Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            value={emailForm.email}
                                            onChange={e => setEmailForm({ email: e.target.value })}
                                            className="w-full px-5 py-3.5 bg-slate-50 rounded-2xl border border-slate-100 font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                                            placeholder="new@email.com"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-indigo-600 text-white py-3.5 rounded-2xl font-black text-sm shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                                    >
                                        {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Save size={18} /> Update Email</>}
                                    </button>
                                </form>
                            </div>
                        )}

                        {/* Notifications */}
                        {activeTab === 'notifications' && (
                            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                                        <Bell size={22} className="text-indigo-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900">Notification Preferences</h3>
                                        <p className="text-slate-400 text-sm font-medium">Control how you receive alerts</p>
                                    </div>
                                </div>
                                {prefLoading ? (
                                    <div className="flex items-center justify-center h-32">
                                        <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                                    </div>
                                ) : (
                                    <div className="space-y-4 max-w-md">
                                        <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl">
                                            <div>
                                                <p className="font-black text-sm text-slate-800">Email Notifications</p>
                                                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">Application status updates, interview alerts</p>
                                            </div>
                                            <Toggle checked={prefs.notifications} onChange={v => setPrefs({ ...prefs, notifications: v })} />
                                        </div>
                                        <button
                                            onClick={handlePrefs}
                                            disabled={loading}
                                            className="w-full bg-indigo-600 text-white py-3.5 rounded-2xl font-black text-sm shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                                        >
                                            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Save size={18} /> Save Preferences</>}
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Privacy */}
                        {activeTab === 'privacy' && (
                            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center">
                                        <Shield size={22} className="text-indigo-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900">Privacy Control</h3>
                                        <p className="text-slate-400 text-sm font-medium">Control profile visibility</p>
                                    </div>
                                </div>
                                {prefLoading ? (
                                    <div className="flex items-center justify-center h-32">
                                        <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                                    </div>
                                ) : (
                                    <div className="space-y-4 max-w-md">
                                        <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl">
                                            <div>
                                                <p className="font-black text-sm text-slate-800">Private Profile</p>
                                                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">Hide your profile from public recruiter search</p>
                                            </div>
                                            <Toggle checked={prefs.privateProfile} onChange={v => setPrefs({ ...prefs, privateProfile: v })} />
                                        </div>
                                        <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-3">
                                            <AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                                            <p className="text-xs font-bold text-amber-700">Enabling private profile will prevent companies from discovering you in applicant searches.</p>
                                        </div>
                                        <button
                                            onClick={handlePrefs}
                                            disabled={loading}
                                            className="w-full bg-indigo-600 text-white py-3.5 rounded-2xl font-black text-sm shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                                        >
                                            {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Save size={18} /> Save Privacy Settings</>}
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </StudentLayout>
    );
};

export default StudentSettings;
