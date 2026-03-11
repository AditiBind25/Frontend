import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    Building2, MapPin, Globe, Mail, Phone,
    Briefcase, Save, Lock, Eye, EyeOff, Camera
} from "lucide-react";
import CompanySidebar from "./CompanySidebar";
import Button from "../components/shared/Button";
import Card from "../components/shared/Card";

const CompanySettings = () => {
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [profileData, setProfileData] = useState({
        companyName: "",
        email: "",
        location: "",
        website: "",
        description: "",
        industry: "",
        phone: "",
        logo: ""
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get("http://localhost:5000/api/company/profile", {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success && res.data.company) {
                setProfileData(res.data.company);
            }
        } catch (error) {
            toast.error("Failed to load profile");
        } finally {
            setLoading(false);
        }
    };

    const handleProfileChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const updateProfile = async (e) => {
        e.preventDefault();
        setUpdating(true);
        try {
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:5000/api/company/profile", profileData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success("Profile updated successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Update failed");
        } finally {
            setUpdating(false);
        }
    };

    const changePassword = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return toast.error("Passwords do not match");
        }
        setUpdating(true);
        try {
            const token = localStorage.getItem("token");
            await axios.put("http://localhost:5000/api/company/change-password", {
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success("Password changed successfully");
            setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
        } catch (error) {
            toast.error(error.response?.data?.message || "Password change failed");
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="flex bg-slate-50 min-h-screen">
                <CompanySidebar />
                <div className="flex-grow flex items-center justify-center">
                    <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                </div>
            </div>
        );
    }

    return (
        <div className="flex bg-slate-50 min-h-screen">
            <CompanySidebar />
            <main className="flex-grow p-6 lg:p-10">
                <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-700">
                    <header>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Organization <span className="text-indigo-600">Settings</span></h1>
                        <p className="text-slate-500 font-medium">Manage your corporate identity and security preferences</p>
                    </header>

                    <div className="grid grid-cols-1 gap-8">
                        {/* Profile Section */}
                        <Card className="p-0 overflow-hidden border-none shadow-xl">
                            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white relative">
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <Building2 size={80} />
                                </div>
                                <h3 className="text-xl font-bold mb-1">Company Profile</h3>
                                <p className="text-indigo-100 text-sm opacity-80">This information is visible to students</p>
                            </div>

                            <form onSubmit={updateProfile} className="p-8 space-y-6 bg-white">
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    <div className="relative group">
                                        <div className="w-32 h-32 bg-slate-100 rounded-[2rem] flex items-center justify-center overflow-hidden border-4 border-white shadow-lg relative">
                                            {profileData.logo ? (
                                                <img src={profileData.logo} alt="Logo" className="w-full h-full object-cover" />
                                            ) : (
                                                <Building2 size={40} className="text-slate-300" />
                                            )}
                                        </div>
                                        <button type="button" className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2.5 rounded-xl shadow-lg hover:scale-110 transition-transform">
                                            <Camera size={18} />
                                        </button>
                                    </div>

                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                                <Building2 size={12} className="text-indigo-500" /> Company Name
                                            </label>
                                            <input
                                                type="text"
                                                name="companyName"
                                                value={profileData.companyName}
                                                onChange={handleProfileChange}
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700"
                                                placeholder="e.g. Acme Corp"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                                <Mail size={12} className="text-indigo-500" /> Contact Email
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={profileData.email}
                                                onChange={handleProfileChange}
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                                <Globe size={12} className="text-indigo-500" /> Website
                                            </label>
                                            <input
                                                type="url"
                                                name="website"
                                                value={profileData.website}
                                                onChange={handleProfileChange}
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700"
                                                placeholder="https://example.com"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                                <MapPin size={12} className="text-indigo-500" /> Location
                                            </label>
                                            <input
                                                type="text"
                                                name="location"
                                                value={profileData.location}
                                                onChange={handleProfileChange}
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700"
                                                placeholder="City, Country"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                                <Briefcase size={12} className="text-indigo-500" /> Industry
                                            </label>
                                            <input
                                                type="text"
                                                name="industry"
                                                value={profileData.industry}
                                                onChange={handleProfileChange}
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700"
                                                placeholder="e.g. Technology"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                                <Phone size={12} className="text-indigo-500" /> Phone
                                            </label>
                                            <input
                                                type="text"
                                                name="phone"
                                                value={profileData.phone}
                                                onChange={handleProfileChange}
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700"
                                                placeholder="+1..."
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">About the Company</label>
                                    <textarea
                                        name="description"
                                        rows="4"
                                        value={profileData.description}
                                        onChange={handleProfileChange}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700 resize-none"
                                        placeholder="Describe your organization's mission and values..."
                                    />
                                </div>

                                <div className="flex justify-end pt-4">
                                    <Button variant="primary" icon={Save} loading={updating} className="px-10 shadow-indigo-600/20">
                                        Save Changes
                                    </Button>
                                </div>
                            </form>
                        </Card>

                        {/* Security Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Card className="p-8 bg-white border-none shadow-xl border-t-4 border-t-indigo-500">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                                        <Lock size={20} />
                                    </div>
                                    <h3 className="text-lg font-black tracking-tight">Access Control</h3>
                                </div>
                                <form onSubmit={changePassword} className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Current Password</label>
                                        <div className="relative">
                                            <input
                                                type={showPasswords.current ? "text" : "password"}
                                                name="currentPassword"
                                                value={passwordData.currentPassword}
                                                onChange={handlePasswordChange}
                                                required
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-indigo-600 transition-colors"
                                            >
                                                {showPasswords.current ? <EyeOff size={16} /> : <Eye size={16} />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">New Password</label>
                                        <div className="relative">
                                            <input
                                                type={showPasswords.new ? "text" : "password"}
                                                name="newPassword"
                                                value={passwordData.newPassword}
                                                onChange={handlePasswordChange}
                                                required
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-indigo-600 transition-colors"
                                            >
                                                {showPasswords.new ? <EyeOff size={16} /> : <Eye size={16} />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Confirm New Password</label>
                                        <div className="relative">
                                            <input
                                                type={showPasswords.confirm ? "text" : "password"}
                                                name="confirmPassword"
                                                value={passwordData.confirmPassword}
                                                onChange={handlePasswordChange}
                                                required
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-indigo-600 transition-colors"
                                            >
                                                {showPasswords.confirm ? <EyeOff size={16} /> : <Eye size={16} />}
                                            </button>
                                        </div>
                                    </div>
                                    <Button variant="secondary" className="w-full mt-4 bg-slate-900 text-white hover:bg-slate-800" loading={updating}>
                                        Update Authentication
                                    </Button>
                                </form>
                            </Card>

                            <div className="space-y-6">
                                {/* Trust card removed */}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CompanySettings;
