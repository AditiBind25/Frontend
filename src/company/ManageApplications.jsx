import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import CompanySidebar from "./CompanySidebar";
import Table from "../components/shared/Table";
import Button from "../components/shared/Button";
import Badge from "../components/shared/Badge";
import {
    Users, Search, FileText, Briefcase, Calendar,
    Loader2, Target, X, Video, CheckCircle, XCircle, Clock, Award
} from "lucide-react";

const API = "http://localhost:5000";

const statusOptions = ["Applied", "Shortlisted", "Interview Scheduled", "Selected", "Rejected", "Waitlisted"];

const statusVariant = (status) => {
    switch (status) {
        case "Selected": return "success";
        case "Rejected": return "danger";
        case "Shortlisted": return "warning";
        case "Interview Scheduled": return "info";
        case "Waitlisted": return "neutral";
        default: return "neutral";
    }
};

const ManageApplications = () => {
    const navigate = useNavigate();
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [scheduleModal, setScheduleModal] = useState(null); // appId
    const [interviewData, setInterviewData] = useState({ date: "", time: "", mode: "Online", location: "", notes: "" });
    const [submitting, setSubmitting] = useState(false);

    const token = localStorage.getItem("token");
    const headers = { Authorization: `Bearer ${token}` };

    const fetchApplications = useCallback(async () => {
        try {
            if (!token) { navigate("/login"); return; }
            const res = await axios.get(`${API}/api/company/applications`, { headers });
            if (res.data.success) setApplications(res.data.applications);
        } catch (err) {
            toast.error("Failed to load applications.");
        } finally {
            setLoading(false);
        }
    }, [token, navigate]);

    useEffect(() => { fetchApplications(); }, [fetchApplications]);

    const handleStatusChange = async (appId, newStatus) => {
        try {
            await axios.put(`${API}/api/internships/status/${appId}`, { status: newStatus }, { headers });
            setApplications(prev => prev.map(app => app._id === appId ? { ...app, status: newStatus } : app));
            toast.success(`Status updated to ${newStatus}`);
        } catch (err) {
            toast.error("Failed to update status.");
        }
    };

    const handleScheduleInterview = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await axios.put(`${API}/api/internships/application/${scheduleModal}/schedule`, {
                date: interviewData.date,
                time: interviewData.time,
                mode: interviewData.mode,
                location: interviewData.location,
                notes: interviewData.notes
            }, { headers });
            handleStatusChange(scheduleModal, "Interview Scheduled");
            toast.success("Interview scheduled successfully!");
            setScheduleModal(null);
            setInterviewData({ date: "", time: "", mode: "Online", location: "", notes: "" });
        } catch (err) {
            toast.error("Failed to schedule interview.");
        } finally {
            setSubmitting(false);
        }
    };

    const filteredApps = applications.filter(app => {
        const matchesSearch =
            app.student?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.internship?.title?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === "All" || app.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    if (loading) return (
        <div className="flex bg-slate-50 min-h-screen">
            <CompanySidebar />
            <div className="flex-grow flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
                <p className="text-slate-400 font-bold text-sm">Loading applications...</p>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
            <CompanySidebar />

            {/* Interview Schedule Modal */}
            {scheduleModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setScheduleModal(null)} />
                    <div className="relative bg-white rounded-[2rem] p-8 max-w-lg w-full m-4 shadow-2xl animate-in zoom-in-95 duration-300">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-black text-slate-900">Schedule Interview</h3>
                                <p className="text-sm text-slate-400 font-medium mt-1">Set interview details for this applicant</p>
                            </div>
                            <button onClick={() => setScheduleModal(null)} className="p-2 rounded-xl hover:bg-slate-100 text-slate-400">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleScheduleInterview} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Date</label>
                                    <input type="date" required value={interviewData.date} onChange={e => setInterviewData({ ...interviewData, date: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Time</label>
                                    <input type="time" required value={interviewData.time} onChange={e => setInterviewData({ ...interviewData, time: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Mode</label>
                                <div className="flex gap-2 p-1 bg-slate-50 rounded-xl">
                                    {["Online", "Offline"].map(m => (
                                        <button key={m} type="button" onClick={() => setInterviewData({ ...interviewData, mode: m })}
                                            className={`flex-1 py-2.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${interviewData.mode === m ? 'bg-white text-indigo-600 shadow' : 'text-slate-400'}`}>
                                            {m}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Location / Link</label>
                                <input type="text" required value={interviewData.location} onChange={e => setInterviewData({ ...interviewData, location: e.target.value })}
                                    placeholder="e.g. Google Meet link or office address"
                                    className="w-full px-4 py-3 bg-slate-50 rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Notes (Optional)</label>
                                <textarea value={interviewData.notes} onChange={e => setInterviewData({ ...interviewData, notes: e.target.value })}
                                    placeholder="Interview instructions or notes..."
                                    rows={2}
                                    className="w-full px-4 py-3 bg-slate-50 rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setScheduleModal(null)} className="flex-1 py-3 rounded-xl font-black text-sm bg-slate-50 text-slate-600 hover:bg-slate-100">Cancel</button>
                                <button type="submit" disabled={submitting}
                                    className="flex-[2] py-3 rounded-xl font-black text-sm bg-indigo-600 text-white hover:bg-indigo-700 flex items-center justify-center gap-2 disabled:opacity-60">
                                    {submitting ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Video size={16} /> Schedule Interview</>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <main className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
                <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700">

                    <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
                                <span className="w-8 h-[2px] bg-indigo-500" /> Applications Console
                            </div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Manage <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Applications</span></h1>
                            <p className="text-slate-500 font-medium mt-1">Review and manage applicants across all your internships</p>
                        </div>
                        <div className="bg-white px-6 py-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
                                <Target size={20} className="text-indigo-600" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Applicants</p>
                                <p className="text-xl font-black text-slate-900">{applications.length}</p>
                            </div>
                        </div>
                    </header>

                    {/* Filters */}
                    <div className="flex flex-col lg:flex-row items-center gap-4">
                        <div className="relative flex-1 w-full group">
                            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" />
                            <input
                                type="text"
                                placeholder="Search by candidate name or internship title..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-14 pr-10 py-4 rounded-2xl border-none bg-white shadow-sm font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                            {searchTerm && (
                                <button onClick={() => setSearchTerm('')} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                    <X size={16} />
                                </button>
                            )}
                        </div>
                        <div className="bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-1 flex-wrap">
                            {["All", "Applied", "Shortlisted", "Interview Scheduled", "Selected", "Rejected"].map((status) => (
                                <button
                                    key={status}
                                    onClick={() => setStatusFilter(status)}
                                    className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${statusFilter === status ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "text-slate-400 hover:bg-slate-50"}`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    </div>

                    <Table
                        headers={[
                            { label: 'Applicant' },
                            { label: 'Internship' },
                            { label: 'Status' },
                            { label: 'Applied Date' },
                            { label: 'Actions', className: 'text-right' }
                        ]}
                        data={filteredApps}
                        renderRow={(app) => (
                            <tr key={app._id} className="group hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-black text-sm">
                                            {app.student?.name?.charAt(0) || "?"}
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-900 text-sm">{app.student?.name}</p>
                                            <p className="text-[10px] font-bold text-slate-400">{app.student?.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="text-sm font-bold text-slate-600">{app.internship?.title}</span>
                                </td>
                                <td className="px-6 py-5">
                                    <Badge variant={statusVariant(app.status)} dot className="font-black uppercase text-[9px] tracking-widest">{app.status}</Badge>
                                </td>
                                <td className="px-6 py-5 text-xs font-bold text-slate-400">
                                    {new Date(app.createdAt).toLocaleDateString('en-GB')}
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center justify-end gap-2">
                                        {app.student?.resume ? (
                                            <a href={`http://localhost:5000${app.student.resume}`} target="_blank" rel="noopener noreferrer" download title="Download Resume"
                                                className="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-600 transition-all inline-flex">
                                                <FileText size={16} />
                                            </a>
                                        ) : (
                                            <span title="No Resume" className="p-2 rounded-xl bg-slate-50 text-slate-300 inline-flex cursor-not-allowed">
                                                <FileText size={16} />
                                            </span>
                                        )}
                                        <button onClick={() => { setScheduleModal(app._id); }} title="Schedule Interview"
                                            disabled={['Selected', 'Rejected'].includes(app.status)}
                                            className="p-2 rounded-xl bg-slate-50 hover:bg-amber-50 text-slate-400 hover:text-amber-600 transition-all disabled:opacity-40">
                                            <Calendar size={16} />
                                        </button>
                                        <select
                                            className="text-[10px] font-black uppercase tracking-widest bg-white border border-slate-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer shadows-sm hover:border-indigo-200 transition-all"
                                            value={app.status}
                                            onChange={(e) => handleStatusChange(app._id, e.target.value)}
                                        >
                                            {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                </td>
                            </tr>
                        )}
                        emptyMessage="No applications found. Try adjusting your search or filter."
                    />
                </div>
            </main>
        </div>
    );
};

export default ManageApplications;
