import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from 'react-toastify';
import { Search, CheckCircle, XCircle, Trash2, MapPin, Globe, Building2, ShieldCheck, AlertCircle, Shield, X, ShieldAlert } from 'lucide-react';
import AdminLayout from './AdminLayout';
import Card from '../components/shared/Card';
import Button from '../components/shared/Button';
import Badge from '../components/shared/Badge';
import Table from '../components/shared/Table';
import Modal from '../components/shared/Modal';

const StatusBadge = ({ state }) => {
  const configs = {
    'Verified': { variant: 'success', label: 'Verified Integrity' },
    'Pending': { variant: 'warning', label: 'Analysis Required' },
    'Rejected': { variant: 'danger', label: 'Denied Protocol' }
  };
  const config = configs[state] || configs.Pending;
  return <Badge variant={config.variant} dot className="font-black uppercase text-[9px] tracking-widest">{config.label}</Badge>;
};

const ManageCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [modal, setModal] = useState(null); // { type, companyId, companyName }

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/company/admin/all", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = Array.isArray(res.data) ? res.data : res.data.companies || [];
        setCompanies(data);
      } catch (error) {
        console.error("Error fetching companies", error);
        toast.error("Failed to fetch organizational metadata.");
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, []);

  const handleStatusChange = async (companyId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`http://localhost:5000/api/company/admin/verify/${companyId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCompanies(companies.map(c => c._id === companyId ? { ...c, isVerified: newStatus } : c));
    } catch (e) {
      console.error(e);
      toast.error(`Protocol failed: Unable to update verification state to ${newStatus}.`);
    }
  };

  const handleDelete = async (companyId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/company/admin/delete/${companyId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompanies(companies.filter(c => c._id !== companyId));
      setModal(null);
    } catch (e) {
      console.error(e);
      toast.error("Redaction failed: Organizational entity remains in registry.");
    }
  };

  const filteredCompanies = companies.filter(company =>
    company.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.industry?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-2">
              <span className="w-8 h-[2px] bg-indigo-500" />
              Corporate Registry
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Organization Audit</h2>
            <p className="text-slate-500 font-medium italic mt-2 max-w-lg">Oversight of corporate entities, verification protocols, and partnership management.</p>
          </div>
          <div className="bg-white px-6 py-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
              <Building2 size={20} className="text-indigo-600" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Registered Labs</p>
              <p className="text-xl font-black text-slate-900 mt-1">{companies.length}</p>
            </div>
          </div>
        </header>

        {/* Operations Bar */}
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="relative flex-1 group w-full">
            <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            <input
              type="text"
              placeholder="Master Search by Company Name, Entity or Industry..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-12 py-5 rounded-[1.8rem] border-none bg-white shadow-sm font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="absolute right-6 top-1/2 -translate-y-1/2 p-1.5 hover:bg-slate-100 rounded-xl text-slate-400">
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Table Section */}
        <Table
          headers={[
            { label: 'Entity Profile' },
            { label: 'Industry & Sector' },
            { label: 'Verification Protocol' },
            { label: 'Audit Actions', className: 'text-right' }
          ]}
          data={filteredCompanies}
          loading={loading}
          renderRow={(company) => (
            <tr key={company._id} className="hover:bg-slate-50/50 transition-colors group">
              <td className="px-6 py-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-[1.4rem] bg-slate-50 text-slate-400 flex items-center justify-center font-black group-hover:scale-110 duration-500 shadow-sm border border-slate-100 overflow-hidden ring-4 ring-white">
                    {company.logo ? (
                      <img src={company.logo} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <Building2 size={24} className="opacity-40" />
                    )}
                  </div>
                  <div>
                    <div className="font-black text-slate-900 tracking-tight text-lg">{company.companyName}</div>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        <MapPin size={12} className="text-indigo-500" /> {company.location}
                      </span>
                      {company.website && (
                        <a href={company.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[10px] text-indigo-500 font-black uppercase tracking-widest hover:text-indigo-600">
                          <Globe size={12} /> External Intel
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-6">
                <div className="space-y-1">
                  <div className="text-sm font-black text-slate-900 tracking-tight">{company.industry || 'General Sector'}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{company.email}</div>
                </div>
              </td>
              <td className="px-6 py-6">
                <StatusBadge state={company.isVerified || company.status} />
              </td>
              <td className="px-6 py-6 text-right">
                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {(company.isVerified !== 'Verified' && company.status !== 'Verified') && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleStatusChange(company._id, 'Verified')}
                      className="text-emerald-500 p-2.5 bg-emerald-50/50 rounded-xl hover:bg-emerald-50"
                      icon={ShieldCheck}
                    />
                  )}
                  {(company.isVerified !== 'Rejected' && company.status !== 'Rejected') && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleStatusChange(company._id, 'Rejected')}
                      className="text-orange-400 p-2.5 bg-orange-50/50 rounded-xl hover:bg-orange-50"
                      icon={XCircle}
                    />
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setModal({ type: 'delete', companyId: company._id, companyName: company.companyName })}
                    className="text-red-400 p-2.5 bg-red-50/50 rounded-xl hover:bg-red-50"
                    icon={Trash2}
                  />
                </div>
              </td>
            </tr>
          )}
          emptyMessage="No organizational metadata signatures detected."
        />
      </div>

      {/* Delete Confirmation Modal */}
      {modal && (
        <Modal
          isOpen={!!modal}
          onClose={() => setModal(null)}
          title="Permanent Entity Redaction"
          icon={ShieldAlert}
        >
          <div className="space-y-6">
            <p className="text-slate-500 font-medium italic leading-relaxed">
              Warning: You are about to initiate the permanent redaction of <span className="text-slate-900 font-black">"{modal.companyName}"</span> from the corporate registry. This will terminate all associated partnerships and metadata.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" className="flex-1" onClick={() => setModal(null)}>Abort</Button>
              <Button variant="danger" className="flex-1" onClick={() => handleDelete(modal.companyId)}>
                Execute Redaction
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </AdminLayout>
  );
};

export default ManageCompanies;
