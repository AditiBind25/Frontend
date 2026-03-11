import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  Search, MapPin, Briefcase, Clock, Calendar,
  Filter, ChevronLeft, ChevronRight, Loader2,
  ArrowRight, Bookmark, BookmarkCheck, Building2, Award
} from 'lucide-react';
import { Link } from "react-router-dom";
import StudentLayout from "./StudentLayout";
import Badge from "../components/shared/Badge";
import Button from "../components/shared/Button";

const SearchInternship = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: "",
    location: "",
    type: "all",
    page: 1
  });
  const [totalPages, setTotalPages] = useState(1);
  const [savedIds, setSavedIds] = useState([]);

  const fetchInternships = useCallback(async () => {
    setLoading(true);
    try {
      const { search, location, type, page } = filters;
      const res = await axios.get(`http://localhost:5000/api/internships?search=${search}&location=${location}&type=${type}&page=${page}&limit=9`);
      if (res.data.success) {
        setInternships(res.data.internships);
        setTotalPages(res.data.pages);
      }
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchSaved = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await axios.get("http://localhost:5000/api/student/saved", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSavedIds(res.data.map(item => item.internship._id));
    } catch (err) {
      console.error("Saved Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchInternships();
  }, [fetchInternships]);

  useEffect(() => {
    fetchSaved();
  }, []);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value, page: 1 });
  };

  const handleSaveToggle = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      if (savedIds.includes(id)) {
        await axios.delete(`http://localhost:5000/api/student/save/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSavedIds(prev => prev.filter(sid => sid !== id));
      } else {
        await axios.post(`http://localhost:5000/api/student/save/${id}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSavedIds(prev => [...prev, id]);
      }
    } catch (err) {
      console.error("Toggle Saved Error:", err);
    }
  };

  return (
    <StudentLayout>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
              <span className="w-8 h-[2px] bg-indigo-500" />
              Opportunity Matrix
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Browse Internships</h2>
            <p className="text-slate-500 font-medium italic mt-2">Discover curated opportunities from top-tier companies globally.</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 relative group">
              <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="text"
                name="search"
                placeholder="Search by title or skills..."
                value={filters.search}
                onChange={handleFilterChange}
                className="w-full bg-slate-50 border-none rounded-[1.8rem] py-4.5 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
              />
            </div>
            <div className="md:col-span-3 relative group">
              <MapPin size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="text"
                name="location"
                placeholder="City or Remote"
                value={filters.location}
                onChange={handleFilterChange}
                className="w-full bg-slate-50 border-none rounded-[1.8rem] py-4.5 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
              />
            </div>
            <div className="md:col-span-3 relative group">
              <Filter size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <select
                name="type"
                value={filters.type}
                onChange={handleFilterChange}
                className="w-full bg-slate-50 border-none rounded-[1.8rem] py-4.5 pl-14 pr-6 text-slate-800 font-bold focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none appearance-none"
              >
                <option value="all">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <div className="md:col-span-1 flex items-center justify-center">
              <Button
                onClick={fetchInternships}
                variant="primary"
                className="w-14 h-14 rounded-[1.5rem] shadow-xl shadow-indigo-600/20"
                icon={ArrowRight}
              />
            </div>
          </div>
        </div>

        {/* Internships Grid */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
          </div>
        ) : internships.length === 0 ? (
          <div className="bg-white p-16 rounded-[2.5rem] text-center border border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">No internships found</h3>
            <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your filters or search keywords to find more opportunities.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internships.map((job) => (
              <div key={job._id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col relative group">
                <button
                  onClick={() => handleSaveToggle(job._id)}
                  className="absolute top-6 right-6 p-2 rounded-xl bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all z-10"
                >
                  {savedIds.includes(job._id) ? <BookmarkCheck size={20} className="text-indigo-600 fill-indigo-600" /> : <Bookmark size={20} />}
                </button>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-bold overflow-hidden border border-indigo-100">
                    {job.company?.logo ? (
                      <img src={job.company.logo} alt="logo" className="w-full h-full object-cover" />
                    ) : (
                      <Building2 size={24} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1 line-clamp-1">{job.company?.companyName}</p>
                    <h4 className="text-lg font-extrabold text-slate-900 line-clamp-1 leading-tight">{job.title}</h4>
                  </div>
                </div>

                <div className="space-y-3 mb-6 flex-1">
                  <div className="flex items-center gap-2 text-slate-500 font-medium text-sm">
                    <MapPin size={16} className="text-slate-400" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 font-medium text-sm">
                    <Clock size={16} className="text-slate-400" />
                    <span>{job.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 font-medium text-sm">
                    <Briefcase size={16} className="text-slate-400" />
                    <span>{job.type}</span>
                  </div>
                  <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest bg-indigo-50/50 px-4 py-2 rounded-xl w-fit border border-indigo-100/50">
                    <Award size={14} className="stroke-[3]" />
                    <span>₹{job.stipend} / month</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {job.skills?.split(',').slice(0, 3).map((skill, i) => (
                    <Badge key={i} variant="neutral" className="text-[10px] font-black uppercase tracking-tighter bg-slate-50 border-slate-100">
                      {skill.trim()}
                    </Badge>
                  ))}
                  {job.skills?.split(',').length > 3 && (
                    <span className="text-[10px] font-bold text-slate-300 px-2 py-1">+{job.skills?.split(',').length - 3} more</span>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                  <Link
                    to={`/student/internship/${job._id}`}
                    className="flex-1 bg-slate-900 text-white text-center py-3 rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all"
                  >
                    View Details
                  </Link>
                  <Link
                    to={`/student/apply/${job._id}`}
                    className="flex-1 bg-indigo-600 text-white text-center py-3 rounded-2xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between pt-10">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Matrix Page <span className="text-indigo-600 font-black">{filters.page}</span> of {totalPages}</p>
          <div className="flex gap-3">
            <Button
              disabled={filters.page === 1}
              onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
              variant="ghost"
              className="bg-white border-slate-200"
              icon={ChevronLeft}
            />
            <Button
              disabled={filters.page === totalPages}
              onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
              variant="ghost"
              className="bg-white border-slate-200"
              icon={ChevronRight}
            />
          </div>
        </div>
      </div>
    </StudentLayout>
  );
};

export default SearchInternship;
