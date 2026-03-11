import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    FileText, Building2, MapPin, Calendar,
    ChevronRight, ArrowUpRight, Loader2, Trash2, X
} from 'lucide-react';
import { Link } from "react-router-dom";
import StudentLayout from "./StudentLayout";
import Badge from "../components/shared/Badge";

const MyApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [withdrawing, setWithdrawing] = useState(null);
    const [confirmWithdraw, setConfirmWithdraw] = useState(null);

    const fetchApplications = useCallback(async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get("http://localhost:5000/api/student/applications", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setApplications(res.data);
        } catch (err) {
            console.error("Fetch Apps Error:", err);
            toast.error("Failed to load your applications.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchApplications();
    }, [fetchApplications]);

    const handleWithdraw = async (id) => {
        setWithdrawing(id);
        try {
            const token = localStorage.getItem("token");
            await axios.delete(`http://localhost:5000/api/student/applications/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Application withdrawn successfully.");
            setApplications(prev => prev.filter(a => a._id !== id));
            setConfirmWithdraw(null);
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to withdraw application.");
        } finally {
            setWithdrawing(null);
        }
    };

    const statusVariant = (status) => {
        switch (status) {
            case "Selected": return "success";
            case "Rejected": return "danger";
            case "Interview Scheduled": return "info";
            case "Shortlisted": return "warning";
            default: return "neutral";
        }
    };

    const canWithdraw = (status) => !["Selected", "Rejected"].includes(status);

    return (
        <StudentLayout>
            {/* Confirm Modal */}
            {confirmWithdraw && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setConfirmWithdraw(null)} />
                    <div className="relative bg-white rounded-[2rem] p-8 max-w-sm w-full m-4 shadow-2xl animate-in zoom-in-95 duration-300">
                        <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Trash2 size={24} className="text-red-500" />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 text-center mb-2">Withdraw Application?</h3>
                        <p className="text-slate-500 text-sm text-center mb-8 font-medium">This will permanently remove your application. This action cannot be undone.</p>
                        <div className="flex gap-3">
                            <button onClick={() => setConfirmWithdraw(null)} className="flex-1 py-3 rounded-2xl font-bold text-sm bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all">Cancel</button>
                            <button
                                onClick={() => handleWithdraw(confirmWithdraw)}
                                disabled={withdrawing === confirmWithdraw}
                                className="flex-1 py-3 rounded-2xl font-black text-sm bg-red-500 text-white hover:bg-red-600 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                            >
                                {withdrawing === confirmWithdraw ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Withdraw'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">My Applications</h2>
                        <p className="text-slate-500 font-medium mt-1">Track your progress across all internships</p>
                    </div>
                    <div className="bg-white px-5 py-3 rounded-2xl border border-slate-100 shadow-sm text-sm font-black text-slate-500">
                        Total: <span className="text-indigo-600">{applications.length}</span>
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
                    </div>
                ) : applications.length === 0 ? (
                    <div className="bg-white p-20 rounded-[2.5rem] text-center border border-dashed border-slate-200">
                        <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <FileText size={32} className="text-slate-300" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">No applications yet</h3>
                        <p className="text-slate-500 max-w-xs mx-auto mb-8">Explore and apply to internships to get started!</p>
                        <Link to="/student/search" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-lg shadow-indigo-100">
                            Browse Internships <ArrowUpRight size={18} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {applications.map((app) => (
                            <div key={app._id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300">
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0">
                                            <Building2 size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-base font-black text-slate-900 leading-tight">{app.internship?.title}</h4>
                                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm font-semibold text-slate-400">
                                                <span className="flex items-center gap-1"><Building2 size={13} /> {app.internship?.company?.companyName}</span>
                                                {app.internship?.location && <span className="flex items-center gap-1"><MapPin size={13} /> {app.internship?.location}</span>}
                                                <span className="flex items-center gap-1"><Calendar size={13} /> {new Date(app.createdAt).toLocaleDateString('en-GB')}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between lg:justify-end gap-4 border-t lg:border-t-0 pt-4 lg:pt-0">
                                        <Badge variant={statusVariant(app.status)} dot>{app.status}</Badge>

                                        <div className="flex items-center gap-2">
                                            {canWithdraw(app.status) && (
                                                <button
                                                    onClick={() => setConfirmWithdraw(app._id)}
                                                    title="Withdraw application"
                                                    className="p-2.5 rounded-xl bg-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all text-xs font-black"
                                                >
                                                    <X size={16} />
                                                </button>
                                            )}
                                            <Link
                                                to={`/student/internship/${app.internship?._id}`}
                                                className="p-2.5 bg-slate-50 text-slate-500 rounded-xl hover:bg-indigo-600 hover:text-white transition-all"
                                            >
                                                <ChevronRight size={20} />
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                {app.status === "Interview Scheduled" && app.interview && (
                                    <div className="mt-5 p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 flex items-start gap-3">
                                        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg shrink-0">
                                            <Calendar size={16} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black text-indigo-800 uppercase tracking-tight">Upcoming Interview</p>
                                            <p className="text-sm font-bold text-indigo-700 mt-0.5">
                                                {new Date(app.interview.date).toLocaleDateString('en-GB')} at {app.interview.time} ({app.interview.mode})
                                            </p>
                                            {app.interview.notes && <p className="text-[11px] font-bold text-indigo-500 mt-1 italic line-clamp-1">{app.interview.notes}</p>}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </StudentLayout>
    );
};

export default MyApplications;
