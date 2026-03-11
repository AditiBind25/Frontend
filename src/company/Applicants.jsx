import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import CompanySidebar from "./CompanySidebar";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import Badge from "../components/shared/Badge";
import {
    Users, Calendar, Clock, Mail, Phone, FileText, CheckCircle2,
    XCircle, Clock3, ArrowLeft, Loader2, Video, Inbox, Award,
    ExternalLink, MapPin, Search, Rocket, Link as LinkIcon, Activity
} from "lucide-react";

const Applicants = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [applicants, setApplicants] = useState([]);
    const [internship, setInternship] = useState(null);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedAppId, setSelectedAppId] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [interviewData, setInterviewData] = useState({
        date: "", time: "", mode: "Online", location: "", notes: ""
    });

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!id) { navigate("/company/manage"); return; }
                const res = await axios.get(`http://localhost:5000/api/internships/applicants/${id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                if (res.data.applications) {
                    setApplicants(res.data.applications);
                    setInternship(res.data.internship);
                } else { setApplicants(res.data); }
            } catch (err) {
                console.error(err);
                toast.error("Failed to fetch applicant metadata.");
            } finally { setLoading(false); }
        };
        fetchApplicants();
    }, [id, navigate]);

    const handleStatusUpdate = async (appId, newStatus) => {
        try {
            const token = localStorage.getItem("token");
            await axios.put(`http://localhost:5000/api/internships/status/${appId}`,
                { status: newStatus }, { headers: { Authorization: `Bearer ${token}` } }
            );
            setApplicants(prev => prev.map(app => app._id === appId ? { ...app, status: newStatus } : app));
        } catch (err) { console.error(err); }
    };

    const submitSchedule = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await axios.put(`http://localhost:5000/api/internships/application/${selectedAppId}/schedule`,
                { date: interviewData.date, time: interviewData.time, mode: interviewData.mode, location: interviewData.location, notes: interviewData.notes },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            handleStatusUpdate(selectedAppId, "Interview Scheduled");
            toast.success("Deployment Signal: Interview parameters transmitted.");
            setModalOpen(false);
        } catch (err) {
            console.error(err);
            toast.error("Transmission Error: Failed to established interview session.");
        }
    };

    if (loading) return (
        <div className="flex bg-slate-50 min-h-screen">
            <CompanySidebar />
            <div className="flex-grow flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg" />
                <p className="text-slate-400 font-black uppercase tracking-widest text-xs animate-pulse">Syncing Candidate Data...</p>
            </div>
        </div>
    );

    const filteredApplicants = applicants.filter(app =>
        app.student?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.student?.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
            <CompanySidebar />
            <main className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
                <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
                    <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <button onClick={() => navigate("/company/manage")} className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 hover:text-indigo-600 transition-colors group">
                                <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> Back to Listings
                            </button>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                                {internship?.title || "Pipeline"} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Applicants</span>
                            </h1>
                        </div>
                        <div className="flex items-center gap-6 bg-white p-4 px-8 rounded-[2rem] border border-slate-100 shadow-sm">
                            <div className="text-center">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Total</p>
                                <p className="text-2xl font-black text-slate-900">{applicants.length}</p>
                            </div>
                            <div className="w-px h-10 bg-slate-100" />
                            <div className="text-center">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Shortlisted</p>
                                <p className="text-2xl font-black text-indigo-600">{applicants.filter(a => ['Shortlisted', 'Interview Scheduled'].includes(a.status)).length}</p>
                            </div>
                        </div>
                    </header>

                    <div className="relative group max-w-2xl">
                        <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                        <input type="text" placeholder="Scan by Name or Email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-16 pr-12 py-5 rounded-[2rem] border-none bg-white shadow-sm font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                    </div>

                    {filteredApplicants.length === 0 ? (
                        <div className="bg-white rounded-[3rem] border-2 border-dashed border-slate-100 py-32 text-center">
                            <Inbox className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                            <h3 className="text-xl font-black text-slate-900">Queue is Empty</h3>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                            {filteredApplicants.map((app) => (
                                <div key={app._id} className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-500 overflow-hidden flex flex-col">
                                    <div className="p-8">
                                        <div className="flex items-start justify-between mb-8">
                                            <div className="flex items-center gap-5">
                                                <div className="w-16 h-16 rounded-[1.5rem] bg-indigo-600 text-white flex items-center justify-center text-2xl font-black shadow-lg shadow-indigo-600/20">{app.student?.name?.charAt(0)}</div>
                                                <div>
                                                    <h3 className="text-xl font-black text-slate-900 tracking-tight">{app.student?.name}</h3>
                                                    <p className="text-xs font-bold text-slate-400 flex items-center gap-2 mt-1"><Mail size={12} /> {app.student?.email}</p>
                                                </div>
                                            </div>
                                            <Badge variant={app.status === 'Selected' ? 'success' : app.status === 'Rejected' ? 'danger' : 'info'} dot className="px-4 py-2 uppercase text-[9px] font-black">{app.status}</Badge>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4 mb-8">
                                            {app.student?.resume ? (
                                                <a href={`http://localhost:5000${app.student.resume}`} target="_blank" rel="noopener noreferrer" download
                                                    className="flex items-center justify-center gap-3 bg-indigo-50 hover:bg-indigo-100 py-4 rounded-2xl text-[10px] font-black text-indigo-600 transition-all border border-indigo-200 uppercase tracking-widest">
                                                    <FileText size={16} /> Download Resume
                                                </a>
                                            ) : (
                                                <div className="flex items-center justify-center gap-3 bg-slate-50 py-4 rounded-2xl text-[10px] font-black text-slate-400 border border-slate-100 uppercase tracking-widest opacity-60">
                                                    <FileText size={16} /> No Resume
                                                </div>
                                            )}
                                            <div className="flex items-center justify-center gap-3 bg-slate-50 py-4 rounded-2xl text-[10px] font-black text-slate-400 border border-slate-100 uppercase tracking-widest opacity-60"><Clock3 size={16} /> Synced</div>
                                        </div>
                                        <div className="flex flex-wrap gap-3 pt-8 border-t border-slate-50">
                                            <Button onClick={() => handleStatusUpdate(app._id, "Shortlisted")} disabled={['Shortlisted', 'Selected', 'Interview Scheduled', 'Rejected'].includes(app.status)} variant="ghost" size="sm" className="flex-1 font-black text-indigo-600 bg-indigo-50/50 rounded-xl" icon={CheckCircle2}>Shortlist</Button>
                                            <Button onClick={() => { setSelectedAppId(app._id); setModalOpen(true); }} disabled={['Selected', 'Rejected'].includes(app.status)} variant="ghost" size="sm" className="flex-1 font-black text-amber-600 bg-amber-50/50 rounded-xl" icon={Video}>Schedule</Button>
                                            <Button onClick={() => handleStatusUpdate(app._id, "Selected")} disabled={app.status === 'Selected'} variant="ghost" size="sm" className="flex-1 font-black text-emerald-600 bg-emerald-50/50 rounded-xl" icon={Award}>Hire</Button>
                                            <Button onClick={() => handleStatusUpdate(app._id, "Rejected")} disabled={app.status === 'Rejected'} variant="ghost" size="sm" className="p-3 text-rose-600 bg-rose-50/50 rounded-xl" icon={XCircle} />
                                        </div>
                                    </div>
                                    {app.interviewDate && (
                                        <div className="bg-amber-50 px-8 py-5 flex items-center justify-between border-t border-amber-100/50">
                                            <div className="flex items-center gap-4"><Calendar size={18} className="text-amber-600" />
                                                <p className="text-sm font-black text-slate-800">{new Date(app.interviewDate).toLocaleString()}</p>
                                            </div>
                                            <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Confirmed</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {modalOpen && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-6 transition-all">
                    <div className="bg-white rounded-[3rem] w-full max-w-xl shadow-2xl p-10 border border-slate-100">
                        <div className="flex items-center justify-between mb-10">
                            <h3 className="text-3xl font-black text-slate-900">Schedule <span className="text-indigo-600">Interview</span></h3>
                            <button onClick={() => setModalOpen(false)} className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center"><XCircle size={24} className="text-slate-400" /></button>
                        </div>
                        <form onSubmit={submitSchedule} className="space-y-8">
                            <div className="grid grid-cols-2 gap-8">
                                <input type="date" required className="bg-slate-50 border-none rounded-2xl py-4 px-6 font-bold" value={interviewData.date} onChange={e => setInterviewData({ ...interviewData, date: e.target.value })} />
                                <input type="time" required className="bg-slate-50 border-none rounded-2xl py-4 px-6 font-bold" value={interviewData.time} onChange={e => setInterviewData({ ...interviewData, time: e.target.value })} />
                            </div>
                            <div className="flex gap-4 p-1.5 bg-slate-50 rounded-[2rem]">
                                {["Online", "Offline"].map(m => (
                                    <button key={m} type="button" onClick={() => setInterviewData({ ...interviewData, mode: m })}
                                        className={`flex-1 py-4 rounded-[1.5rem] text-xs font-black uppercase transition-all ${interviewData.mode === m ? "bg-white text-indigo-600 shadow-xl" : "text-slate-400"}`}>{m}</button>
                                ))}
                            </div>
                            <input type="text" placeholder="Engagement Location or Link" required className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 font-bold" value={interviewData.location} onChange={e => setInterviewData({ ...interviewData, location: e.target.value })} />
                            <div className="flex gap-6 pt-6">
                                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-5 rounded-3xl bg-slate-50 text-slate-400 font-black uppercase text-xs">Abort</button>
                                <Button type="submit" variant="primary" size="lg" className="flex-[2] h-16 rounded-[2rem] font-black uppercase text-xs shadow-2xl shadow-indigo-600/30" icon={Rocket}>Execute</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Applicants;
