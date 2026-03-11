import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    User, Mail, School, GraduationCap, Calendar,
    Award, FileText, Link as LinkIcon, MapPin,
    CheckCircle2, AlertCircle, Save, Loader2, Plus, X, Upload, Eye
} from 'lucide-react';
import StudentLayout from "./StudentLayout";
import Card from "../components/shared/Card";
import Button from "../components/shared/Button";
import Badge from "../components/shared/Badge";

const StudentProfile = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        college: "",
        course: "",
        year: "",
        cgpa: "",
        skills: [],
        bio: "",
        experience: "",
        resume: "",
        portfolio: "",
        address: "",
    });

    const [skillInput, setSkillInput] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [resumeFileName, setResumeFileName] = useState("");
    const fileInputRef = useRef(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get("http://localhost:5000/api/student/profile", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setFormData(res.data);
        } catch (err) {
            console.error("Profile Fetch Error:", err);
            toast.error("Failed to fetch profile data.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAddSkill = () => {
        if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
            setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
            setSkillInput("");
        }
    };

    const handleRemoveSkill = (skill) => {
        setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
    };

    const handleResumeUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.type !== 'application/pdf') {
            toast.error("Only PDF files are allowed.");
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            toast.error("File size must be under 2MB.");
            return;
        }

        setUploading(true);
        try {
            const token = localStorage.getItem("token");
            const fd = new FormData();
            fd.append("resume", file);
            const res = await axios.post("http://localhost:5000/api/student/resume", fd, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            });
            if (res.data.success) {
                setFormData(prev => ({ ...prev, resume: res.data.resumeUrl }));
                setResumeFileName(file.name);
                toast.success("Resume uploaded successfully!");
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to upload resume.");
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);

        try {
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:5000/api/student/profile", formData, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Profile updated successfully!");
        } catch (err) {
            toast.error("Failed to update profile. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <StudentLayout>
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
            </div>
        </StudentLayout>
    );

    return (
        <StudentLayout>
            <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
                            <span className="w-8 h-[2px] bg-indigo-500" />
                            Academic Identity
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Professional Profile</h2>
                        <p className="text-slate-500 font-medium italic mt-2">Curate your professional presence and highlight your academic journey.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Info Section */}
                    <Card
                        title="Basic Information"
                        subtitle="Your primary contact and identity details"
                        className="p-2"
                        icon={User}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Full Name</label>
                                <div className="relative group">
                                    <User size={18} className="absolute left-4 top-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name || ""}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Email Address</label>
                                <div className="relative cursor-not-allowed">
                                    <Mail size={18} className="absolute left-4 top-4 text-slate-300" />
                                    <input
                                        type="email"
                                        value={formData.email || ""}
                                        disabled
                                        className="w-full bg-slate-100 border-none rounded-2xl py-3.5 pl-12 pr-4 text-slate-400 font-bold outline-none"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Professional Bio</label>
                                <textarea
                                    name="bio"
                                    value={formData.bio || ""}
                                    onChange={handleChange}
                                    placeholder="Tell us about yourself and your career goals..."
                                    rows="4"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-4 px-5 text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none resize-none"
                                />
                            </div>
                        </div>
                    </Card>

                    {/* Academic Background */}
                    <Card
                        title="Academic Background"
                        subtitle="Details of your educational journey"
                        className="p-2"
                        icon={School}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">College / University</label>
                                <div className="relative group">
                                    <School size={18} className="absolute left-4 top-4 text-slate-400 transition-colors group-focus-within:text-indigo-500" />
                                    <input
                                        type="text"
                                        name="college"
                                        value={formData.college || ""}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Degree / Course</label>
                                <div className="relative group">
                                    <GraduationCap size={18} className="absolute left-4 top-4 text-slate-400 transition-colors group-focus-within:text-indigo-500" />
                                    <input
                                        type="text"
                                        name="course"
                                        value={formData.course || ""}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Graduation Year</label>
                                <div className="relative group">
                                    <Calendar size={18} className="absolute left-4 top-4 text-slate-400 transition-colors group-focus-within:text-indigo-500" />
                                    <input
                                        type="text"
                                        name="year"
                                        value={formData.year || ""}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">CGPA / Percentage</label>
                                <div className="relative group">
                                    <Award size={18} className="absolute left-4 top-4 text-slate-400 transition-colors group-focus-within:text-indigo-500" />
                                    <input
                                        type="text"
                                        name="cgpa"
                                        value={formData.cgpa || ""}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
                                    />
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Skills & Experience */}
                    <Card
                        title="Skills & Experience"
                        subtitle="Showcase your technical and practical expertise"
                        className="p-2"
                        icon={Award}
                    >
                        <div className="space-y-8 mt-4">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Technical Skills</label>
                                <div className="flex flex-wrap gap-2.5 mb-3">
                                    {formData.skills.map((skill, index) => (
                                        <Badge
                                            key={index}
                                            variant="info"
                                            className="px-4 py-2 font-black transition-all hover:pr-2 group"
                                        >
                                            {skill}
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveSkill(skill)}
                                                className="ml-2 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                            >
                                                <X size={14} />
                                            </button>
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex gap-3">
                                    <input
                                        type="text"
                                        value={skillInput}
                                        onChange={(e) => setSkillInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                                        placeholder="Add a skill (e.g. React.js)"
                                        className="flex-1 bg-slate-50 border-none rounded-2xl py-3.5 px-5 text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none"
                                    />
                                    <Button
                                        type="button"
                                        onClick={handleAddSkill}
                                        variant="primary"
                                        icon={Plus}
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Work Experience / Projects</label>
                                <textarea
                                    name="experience"
                                    value={formData.experience || ""}
                                    onChange={handleChange}
                                    placeholder="Describe your internships, freelance projects, or significant university assignments..."
                                    rows="5"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-4 px-5 text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none resize-none"
                                />
                            </div>
                        </div>
                    </Card>

                    {/* Links & Attachments */}
                    <Card
                        title="Links & Attachments"
                        subtitle="Share your external portfolios and resumes"
                        className="p-2"
                        icon={LinkIcon}
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Resume (PDF)</label>
                                <input
                                    type="file"
                                    accept=".pdf"
                                    ref={fileInputRef}
                                    onChange={handleResumeUpload}
                                    className="hidden"
                                />
                                <div
                                    onClick={() => !uploading && fileInputRef.current?.click()}
                                    className={`w-full border-2 border-dashed rounded-2xl py-6 px-5 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${uploading ? 'border-indigo-300 bg-indigo-50/30' : formData.resume ? 'border-emerald-300 bg-emerald-50/30 hover:border-emerald-400' : 'border-slate-200 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/30'}`}
                                >
                                    {uploading ? (
                                        <>
                                            <Loader2 size={28} className="text-indigo-500 animate-spin" />
                                            <span className="text-xs font-bold text-indigo-500">Uploading...</span>
                                        </>
                                    ) : formData.resume ? (
                                        <>
                                            <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center">
                                                <FileText size={22} className="text-emerald-600" />
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <CheckCircle2 size={14} className="text-emerald-500" />
                                                <span className="text-xs font-black text-emerald-600">Resume Uploaded</span>
                                            </div>
                                            {resumeFileName && (
                                                <span className="text-[11px] font-medium text-slate-500 truncate max-w-[200px]">{resumeFileName}</span>
                                            )}
                                            <span className="text-[10px] text-slate-400 mt-1">Click to replace</span>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center">
                                                <Upload size={22} className="text-slate-400" />
                                            </div>
                                            <span className="text-xs font-bold text-slate-500">Click to upload PDF</span>
                                            <span className="text-[10px] text-slate-400">Max 2MB</span>
                                        </>
                                    )}
                                </div>
                                {formData.resume && (
                                    <div className="flex items-center gap-4 ml-1">
                                        <a
                                            href={`http://localhost:5000${formData.resume}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:underline"
                                        >
                                            <Eye size={14} /> View Resume
                                        </a>
                                        <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
                                            <CheckCircle2 size={10} /> Uploaded Successfully
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Portfolio / LinkedIn</label>
                                <div className="relative group">
                                    <LinkIcon size={18} className="absolute left-4 top-4 text-slate-400 transition-colors group-focus-within:text-indigo-500" />
                                    <input
                                        type="text"
                                        name="portfolio"
                                        value={formData.portfolio || ""}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Current Address</label>
                                <div className="relative group">
                                    <MapPin size={18} className="absolute left-4 top-4 text-slate-400 transition-colors group-focus-within:text-indigo-500" />
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address || ""}
                                        onChange={handleChange}
                                        className="w-full bg-slate-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-slate-800 font-medium focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
                                    />
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="flex justify-end pt-4">
                        <Button
                            type="submit"
                            disabled={saving}
                            variant="primary"
                            size="lg"
                            className="px-16 shadow-2xl shadow-indigo-600/30"
                            icon={saving ? Loader2 : Save}
                        >
                            {saving ? "Updating Profile..." : "Save Changes"}
                        </Button>
                    </div>
                </form>
            </div>
        </StudentLayout>
    );
};

export default StudentProfile;
