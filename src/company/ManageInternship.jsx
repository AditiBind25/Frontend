import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import CompanySidebar from "./CompanySidebar";
import Table from "../components/shared/Table";
import Button from "../components/shared/Button";
import Badge from "../components/shared/Badge";
import {
  Users,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Plus,
  Search,
  MoreVertical,
  MapPin,
  X,
  Target
} from "lucide-react";

const ManageInternship = () => {
  const navigate = useNavigate();
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const res = await axios.get(
          "http://localhost:5000/api/internships/my-internships",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        // Correctly handle the response structure
        setInternships(res.data.internships || []);
      } catch (err) {
        console.error("Failed to fetch internships", err);
        setInternships([]); // Fallback to empty array on error
        toast.error("Failed to fetch internships.");
      } finally {
        setLoading(false);
      }
    };

    fetchInternships();
  }, [navigate]);

  const handleDelete = async (id) => {
    if (window.confirm("Protocol Caution: This will permanently redact this internship and all associated talent metrics. Proceed?")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`http://localhost:5000/api/internships/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setInternships(internships.filter((job) => job._id !== id));
        toast.success("Success: Internship redacted and talent logs purged.");
      } catch (err) {
        console.error("Failed to delete", err);
        toast.error("Operation Failed: Security clearance or server mismatch.");
      }
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    try {
      const token = localStorage.getItem("token");
      const newStatus = currentStatus === "Open" ? "Closed" : "Open";
      await axios.put(`http://localhost:5000/api/internships/update/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setInternships(prev => prev.map(job => job._id === id ? { ...job, status: newStatus } : job));
      toast.success("Status updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status.");
    }
  };

  const filteredInternships = internships.filter(job =>
    job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex bg-slate-50 min-h-screen">
      <CompanySidebar />
      <div className="flex-grow flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg" />
        <p className="text-slate-400 font-black uppercase tracking-widest text-xs animate-pulse">Aggregating Opportunity Data...</p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <CompanySidebar />

      <main className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
        <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">

          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
                <span className="w-8 h-[2px] bg-indigo-500" />
                Asset Management
              </div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                Manage <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Internships</span>
              </h1>
              <p className="text-slate-500 font-medium italic mt-2 max-w-lg">Track recruitment velocity, adjust technical scopes, and manage operational status of your postings.</p>
            </div>
            <Button
              variant="primary"
              size="lg"
              icon={Plus}
              className="shadow-2xl shadow-indigo-600/30 font-black"
              onClick={() => navigate('/company/post')}
            >
              Post New Opportunity
            </Button>
          </header>

          {/* Operations Bar */}
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="relative flex-1 w-full group">
              <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="text"
                placeholder="Scan by Role Title, Industrial Location or Technical Tag..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-12 py-5 rounded-[2rem] border-none bg-white shadow-sm font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="absolute right-6 top-1/2 -translate-y-1/2 p-1.5 hover:bg-slate-100 rounded-xl text-slate-400">
                  <X size={16} />
                </button>
              )}
            </div>
            <div className="bg-white px-6 py-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
                <Target size={20} className="text-indigo-600" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Total Assets</p>
                <p className="text-xl font-black text-slate-900 mt-1">{internships.length}</p>
              </div>
            </div>
          </div>

          <Table
            headers={[
              { label: 'Role Specification' },
              { label: 'Talent Influx' },
              { label: 'Operational Registry' },
              { label: 'Deployment Timeline' },
              { label: 'Strategic Actions', className: 'text-right' }
            ]}
            data={filteredInternships}
            renderRow={(job) => (
              <tr key={job._id} className="group hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-6 font-black text-slate-900 tracking-tight">
                  <div className="flex flex-col gap-1">
                    <span className="text-base">{job.title}</span>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      <MapPin size={10} /> {job.location} • {job.type}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="font-black text-indigo-600 hover:bg-indigo-50 gap-2"
                    onClick={() => navigate(`/company/applicants/${job._id}`)}
                  >
                    <Users size={14} />
                    Pipeline
                  </Button>
                </td>
                <td className="px-6 py-6">
                  <Badge
                    variant={job.status === 'Open' ? 'success' : 'danger'}
                    dot
                    className="font-black uppercase text-[9px] tracking-widest"
                  >
                    {job.status === 'Open' ? 'Live Protocol' : 'Closed Loop'}
                  </Badge>
                </td>
                <td className="px-6 py-6">
                  <div className="flex flex-col">
                    <span className="text-xs font-black text-slate-600">
                      {new Date(job.createdAt).toLocaleDateString('en-GB')}
                    </span>
                    <span className="text-[8px] font-black text-slate-300 uppercase tracking-[0.2em] mt-0.5">Established</span>
                  </div>
                </td>
                <td className="px-6 py-6 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-slate-500 p-2 hover:bg-white border border-transparent hover:border-slate-100"
                      icon={Pencil}
                      onClick={() => navigate(`/company/edit/${job._id}`)}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className={job.status === 'Open' ? 'text-orange-400 p-2 hover:bg-orange-50' : 'text-emerald-500 p-2 hover:bg-emerald-50'}
                      icon={job.status === 'Open' ? EyeOff : Eye}
                      onClick={() => handleStatusToggle(job._id, job.status || "Open")}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-400 p-2 hover:bg-red-50"
                      icon={Trash2}
                      onClick={() => handleDelete(job._id)}
                    />
                  </div>
                  <div className="group-hover:hidden text-slate-300">
                    <MoreVertical size={20} className="ml-auto" />
                  </div>
                </td>
              </tr>
            )}
            emptyMessage="No organizational assets detected in registry. Synchronize new postings."
          />
        </div>
      </main>
    </div>
  );
};

export default ManageInternship;
