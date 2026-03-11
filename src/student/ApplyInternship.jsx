import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  CheckCircle2, AlertCircle, Building2,
  FileText, ArrowLeft, Send, Loader2, Info
} from 'lucide-react';
import StudentLayout from "./StudentLayout";

const ApplyInternship = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchRequiredData = async () => {
      try {
        const token = localStorage.getItem("token");
        const internRes = await axios.get(`http://localhost:5000/api/internships/details/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setInternship(internRes.data.internship || internRes.data);

        const profileRes = await axios.get("http://localhost:5000/api/student/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(profileRes.data);
      } catch (err) {
        console.error("Fetch Apply Page Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRequiredData();
  }, [id]);

  const handleApply = async () => {
    if (!profile?.resume) {
      toast.error("Profile Incomplete: Please add a resume link in your profile before applying.");
      navigate("/student/profile");
      return;
    }

    try {
      setSubmitting(true);
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `http://localhost:5000/api/internships/apply/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        toast.success("Success: Application transmission received.");
        navigate("/student/status");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Critical: Failed to submit application signal.");
    } finally {
      setSubmitting(false);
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
      <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 font-bold hover:text-indigo-600 transition-colors group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Cancel and Return
        </button>

        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
          <div className="bg-indigo-600 p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl font-extrabold mb-2">Confirm Application</h2>
            <p className="text-indigo-100 font-medium">Please review your profile details before submitting</p>
          </div>

          <div className="p-8 md:p-12 space-y-10">
            {/* Target Job */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Applying For</p>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-1">{internship?.title}</h3>
              <div className="flex items-center gap-2 text-indigo-600 font-bold">
                <Building2 size={18} />
                <span>{internship?.company?.companyName}</span>
              </div>
            </div>

            {/* Credentials Section */}
            <div className="space-y-6">
              <h4 className="text-lg font-bold text-slate-800 border-l-4 border-indigo-500 pl-4">Your Credentials Summary</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white">
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Full Name</p>
                  <p className="text-slate-800 font-bold">{profile?.name || "N/A"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Academic Institution</p>
                  <p className="text-slate-800 font-bold">{profile?.college || "N/A"}</p>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Resume Attachment</p>
                  <div className="flex items-center gap-2 text-indigo-600 font-bold break-all bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100/50">
                    <FileText size={18} className="flex-shrink-0" />
                    <span className="line-clamp-1">{profile?.resume || "No resume link found!"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notice */}
            <div className="flex gap-4 p-6 bg-amber-50 rounded-3xl border border-amber-100">
              <Info size={24} className="text-amber-600 flex-shrink-0" />
              <p className="text-sm font-semibold text-amber-800 leading-relaxed">
                By submitting this application, your full profile including your resume, skills, and academic background will be visible to the hiring manager at <span className="font-bold underline">{internship?.company?.companyName}</span>.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row gap-4 pt-4">
              <button
                onClick={() => navigate(-1)}
                className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all border border-slate-200"
              >
                Go Back
              </button>
              <button
                onClick={handleApply}
                disabled={submitting}
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-slate-900 shadow-xl shadow-indigo-100 transition-all disabled:opacity-50 active:scale-[0.98]"
              >
                {submitting ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                {submitting ? "Submitting..." : "Submit Application Now"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default ApplyInternship;
