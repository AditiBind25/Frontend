import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import CompanySidebar from "./CompanySidebar";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import Badge from "../components/shared/Badge";
import {
    Briefcase,
    MapPin,
    Clock,
    IndianRupee,
    Calendar,
    ArrowLeft,
    Save,
    Loader2,
    AlertCircle,
    FileEdit,
    Power,
    CheckCircle2,
    Rocket,
    Activity
} from "lucide-react";

const EditInternship = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [internship, setInternship] = useState({
        title: "",
        type: "Remote",
        duration: "",
        stipend: "",
        skills: "",
        location: "",
        description: "",
        lastDate: "",
        status: "Open"
    });

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        const fetchInternship = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await axios.get(`http://localhost:5000/api/internships/details/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const fetchedData = res.data.internship || res.data;
                if (fetchedData.lastDate) {
                    fetchedData.lastDate = new Date(fetchedData.lastDate).toISOString().split('T')[0];
                }
                setInternship(fetchedData);
            } catch (err) {
                console.error("Fetch error", err);
                navigate("/company/manage");
            } finally {
                setLoading(false);
            }
        };
        fetchInternship();
    }, [id, navigate]);

    const handleChange = (e) => {
        setInternship({ ...internship, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setUpdating(true);
            const token = localStorage.getItem("token");
            await axios.put(`http://localhost:5000/api/internships/update/${id}`,
                internship,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Internship updated successfully!");
            navigate("/company/manage");
        } catch (err) {
            console.error(err);
            toast.error("Failed to update internship.");
        } finally {
            setUpdating(false);
        }
    };

    if (loading) return (
        <div className="flex bg-slate-50 min-h-screen">
            <CompanySidebar />
            <div className="flex-grow flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg" />
                <p className="text-slate-400 font-black uppercase tracking-widest text-xs animate-pulse">Retrieving Asset Metadata...</p>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
            <CompanySidebar />

            <main className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
                <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">

                    {/* Header */}
                    <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <button
                                onClick={() => navigate(-1)}
                                className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 hover:text-indigo-600 transition-colors group"
                            >
                                <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
                                Return to Index
                            </button>
                            <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
                                <span className="w-8 h-[2px] bg-indigo-500" />
                                Asset Modification
                            </div>
                            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                                Edit <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Opportunity</span>
                            </h1>
                            <p className="text-slate-500 font-medium italic mt-2 max-w-lg">Refine the published technical scope and operational parameters of this listing.</p>
                        </div>

                        <div className="flex items-center gap-4 bg-white p-3 pr-8 rounded-[2rem] border border-slate-100 shadow-sm ring-4 ring-slate-50/50">
                            <button
                                type="button"
                                onClick={() => setInternship({ ...internship, status: internship.status === 'Open' ? 'Closed' : 'Open' })}
                                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${internship.status === 'Open'
                                    ? 'bg-emerald-50 text-emerald-600 shadow-inner'
                                    : 'bg-rose-50 text-rose-600 shadow-inner'
                                    }`}
                            >
                                <Power size={20} />
                            </button>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Operational Registry</p>
                                <div className="flex items-center gap-2 mt-1.5">
                                    <div className={`w-2 h-2 rounded-full ${internship.status === 'Open' ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                                    <span className="text-xs font-black uppercase tracking-tight">
                                        {internship.status === 'Open' ? 'Live Protocol' : 'Closed Loop'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </header>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Core Specification */}
                        <Card
                            title="Registry Parameters"
                            subtitle="Logistical and structural definitions"
                            icon={Activity}
                            className="p-2"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                                <div className="md:col-span-2 space-y-3">
                                    <FormLabel label="Internship Title" icon={Briefcase} />
                                    <div className="relative group">
                                        <Briefcase size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                        <input
                                            name="title"
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                                            value={internship.title}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <FormLabel label="Deployment Protocol" icon={MapPin} />
                                    <div className="relative group">
                                        <MapPin size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors z-10" />
                                        <select
                                            name="type"
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm appearance-none"
                                            value={internship.type}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="Remote">Remote Protocol</option>
                                            <option value="Onsite">Onsite Presence</option>
                                            <option value="Hybrid">Hybrid Model</option>
                                            <option value="Full">Full-ime</option>
                                            <option value="Part">Part-ime</option>

                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <FormLabel label="Registry Deadline" icon={Calendar} />
                                    <div className="relative group">
                                        <Calendar size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                        <input
                                            type="date"
                                            name="lastDate"
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                                            value={internship.lastDate || ""}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <FormLabel label="Stipend Matrix" icon={IndianRupee} />
                                    <div className="relative group">
                                        <IndianRupee size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                        <input
                                            name="stipend"
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                                            value={internship.stipend}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <FormLabel label="Commitment Span" icon={Clock} />
                                    <div className="relative group">
                                        <Clock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                        <input
                                            name="duration"
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                                            value={internship.duration}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="md:col-span-2 space-y-3">
                                    <FormLabel label="Geographic Context" icon={MapPin} />
                                    <div className="relative group">
                                        <MapPin size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                        <input
                                            name="location"
                                            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none shadow-sm"
                                            value={internship.location}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Description Section */}
                        <Button
                            type="submit"
                            disabled={updating}
                            variant="primary"
                            size="lg"
                            className="w-full shadow-2xl shadow-indigo-600/30 font-black h-16 rounded-[2rem]"
                            icon={updating ? Loader2 : Save}
                        >
                            {updating ? "Synchronizing Asset..." : "Commit Modifications"}
                        </Button>
                    </form>
                </div>
            </main>
        </div>
    );
};

const FormLabel = ({ label, icon: Icon }) => (
    <label className="flex items-center gap-2 mb-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
        <Icon size={12} className="text-slate-300" />
        {label}
    </label>
);

export default EditInternship;
