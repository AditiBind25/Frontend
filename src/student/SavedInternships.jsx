import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    Bookmark, Building2, MapPin, Award,
    Trash2, ArrowRight, Loader2, Briefcase
} from 'lucide-react';
import { Link } from "react-router-dom";
import StudentLayout from "./StudentLayout";

const SavedInternships = () => {
    const [saved, setSaved] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSaved();
    }, []);

    const fetchSaved = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get("http://localhost:5000/api/student/saved", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setSaved(res.data);
        } catch (err) {
            console.error("Fetch Saved Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const removeSaved = async (id) => {
        try {
            const token = localStorage.getItem("token");
            await axios.delete(`http://localhost:5000/api/student/save/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setSaved(saved.filter(item => item.internship._id !== id));
        } catch (err) {
            console.error("Remove Error:", err);
        }
    };

    return (
        <StudentLayout>
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Saved Internships</h2>
                        <p className="text-slate-500 font-medium">Keep track of opportunities you're interested in</p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
                    </div>
                ) : saved.length === 0 ? (
                    <div className="bg-white p-20 rounded-[2.5rem] text-center border border-dashed border-slate-200">
                        <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <Bookmark size={32} className="text-slate-300" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">No bookmarks yet</h3>
                        <p className="text-slate-500 max-w-xs mx-auto mb-8">Save internships you like to view them later and apply when you're ready.</p>
                        <Link to="/student/search" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-lg shadow-indigo-100">
                            Find Internships <ArrowRight size={18} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {saved.map((item) => (
                            <div key={item._id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col relative group">
                                <button
                                    onClick={() => removeSaved(item.internship._id)}
                                    className="absolute top-6 right-6 p-2 rounded-xl bg-slate-50 text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
                                    title="Remove bookmark"
                                >
                                    <Trash2 size={20} />
                                </button>

                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-bold overflow-hidden border border-indigo-100">
                                        <Building2 size={24} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1 line-clamp-1">{item.internship?.company?.companyName}</p>
                                        <h4 className="text-lg font-extrabold text-slate-900 line-clamp-1 leading-tight">{item.internship?.title}</h4>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-8 flex-1">
                                    <div className="flex items-center gap-2 text-slate-500 font-medium text-sm">
                                        <MapPin size={16} className="text-slate-400" />
                                        <span>{item.internship?.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-500 font-medium text-sm">
                                        <Briefcase size={16} className="text-slate-400" />
                                        <span>{item.internship?.type}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm bg-emerald-50 px-3 py-1 rounded-lg w-fit border border-emerald-100">
                                        <Award size={14} />
                                        <span>₹{item.internship?.stipend} / month</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                                    <Link
                                        to={`/student/internship/${item.internship?._id}`}
                                        className="flex-1 bg-slate-900 text-white text-center py-3.5 rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all shadow-sm"
                                    >
                                        Details
                                    </Link>
                                    <Link
                                        to={`/student/apply/${item.internship?._id}`}
                                        className="flex-1 bg-indigo-600 text-white text-center py-3.5 rounded-2xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 shadow-indigo-200"
                                    >
                                        Apply Now
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </StudentLayout>
    );
};

export default SavedInternships;
