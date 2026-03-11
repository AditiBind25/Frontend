import React, { useState, useEffect, useCallback } from 'react';
import { Trash2, AlertTriangle, ChevronLeft, ChevronRight, Search, X, FileText, User, Mail, Briefcase, Calendar, CheckCircle, Clock, XCircle, MoreVertical, Filter, Activity, Eye, ShieldCheck, ShieldAlert } from 'lucide-react';
import AdminLayout from './AdminLayout';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import Table from '../components/shared/Table';
import Modal from '../components/shared/Modal';

const API = 'http://localhost:5000/api/admin';

const ManageApplications = () => {
    const [applications, setApplications] = useState([]);
    const [total, setTotal] = useState(0);
    const [pages, setPages] = useState(1);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [loading, setLoading] = useState(false);
    const [modal, setModal] = useState(null); // { type, app }
    const [toast, setToast] = useState('');

    const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

    const fetchApplications = useCallback(async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const params = new URLSearchParams({ page, limit: 10 });
            if (search) params.append('search', search);
            if (statusFilter) params.append('status', statusFilter);

            const res = await fetch(`${API}/applications?${params}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (data.success) {
                setApplications(data.applications);
                setTotal(data.total);
                setPages(data.pages);
            }
        } catch { showToast('Flux sync failure: Applications'); }
        finally { setLoading(false); }
    }, [page, search, statusFilter]);

    useEffect(() => { fetchApplications(); }, [fetchApplications]);

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API}/applications/${id}/status`, {
                method: 'PATCH',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: newStatus })
            });
            const data = await res.json();
            if (data.success) {
                showToast(`Instruction Executed: ${newStatus}`);
                fetchApplications();
            }
        } catch { showToast('Protocol override failed'); }
        setModal(null);
    };

    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API}/applications/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (data.success) { showToast('Record Redacted'); fetchApplications(); }
        } catch { showToast('Redaction failed'); }
        setModal(null);
    };

    const StatusOption = ({ status, current, onClick }) => (
        <button
            onClick={() => onClick(status)}
            className={`w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest flex items-center justify-between transition-all ${current === status ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'
                }`}
        >
            {status}
            {current === status && <CheckCircle size={12} />}
        </button>
    );

    return (
        <AdminLayout>
            <div className="space-y-8 pb-10">
                {/* Compact Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">
                            <FileText size={12} />
                            Hiring Pipeline
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Talent <span className="text-indigo-600">Acquisition</span></h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="px-5 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Leads</span>
                            <span className="text-lg font-black text-slate-900 leading-none">{total}</span>
                        </div>
                    </div>
                </header>

                {/* Filters Row */}
                <div className="flex flex-col lg:flex-row items-center gap-4">
                    <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl w-full lg:w-fit overflow-x-auto no-scrollbar">
                        {[
                            { label: 'Pipeline', value: '' },
                            { label: 'Applied', value: 'Applied' },
                            { label: 'Review', value: 'Shortlisted' },
                            { label: 'Selected', value: 'Selected' },
                            { label: 'Rejected', value: 'Rejected' }
                        ].map(f => (
                            <button
                                key={f.value}
                                onClick={() => { setStatusFilter(f.value); setPage(1); }}
                                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 min-w-max ${statusFilter === f.value
                                    ? 'bg-white text-indigo-600 shadow-sm'
                                    : 'text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>

                    <div className="relative flex-1 w-full group">
                        <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Master Search Pipeline..."
                            value={search}
                            onChange={e => { setSearch(e.target.value); setPage(1); }}
                            className="w-full pl-14 pr-12 py-3.5 rounded-2xl border border-slate-50 bg-white shadow-sm font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-300"
                        />
                        {search && (
                            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-600"><X size={14} /></button>
                        )}
                    </div>
                </div>

                {/* Main Table */}
                <Card className="p-0 overflow-hidden border-none shadow-sm rounded-[2rem] bg-white">
                    <Table
                        headers={[
                            { label: 'Candidate Identity' },
                            { label: 'Internship Name' },
                            { label: 'Status' },
                            { label: 'Submission' },
                            { label: 'Actions', className: 'text-right' }
                        ]}
                        data={applications}
                        loading={loading}
                        renderRow={(app) => (
                            <tr key={app._id} className="hover:bg-slate-50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-xl bg-slate-50 text-indigo-600 flex items-center justify-center font-black group-hover:scale-110 duration-500 border border-slate-100">
                                            {(app.student?.name || app.student?.email || '?').charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-900 text-xs tracking-tight">{app.student?.name || 'Unknown Intel'}</p>
                                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">{app.student?.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="font-black text-slate-600 text-[11px] uppercase tracking-tight line-clamp-1 max-w-[200px]">{app.internship?.title || 'Redacted Protocol'}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <Badge
                                        variant={app.status === 'Selected' ? 'success' : app.status === 'Rejected' ? 'danger' : 'neutral'}
                                        dot
                                        className="font-black text-[7px] tracking-widest uppercase"
                                    >
                                        {app.status}
                                    </Badge>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-slate-400 font-black text-[9px] uppercase">
                                        <Clock size={10} />
                                        {new Date(app.createdAt).toLocaleDateString('en-GB')}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        {app.student?.resume ? (
                                            <a href={`http://localhost:5000${app.student.resume}`} target="_blank" rel="noopener noreferrer" download title="Download Resume"
                                                className="p-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-600 transition-all inline-flex">
                                                <FileText size={14} />
                                            </a>
                                        ) : (
                                            <span title="No Resume" className="p-2 rounded-xl bg-slate-50 text-slate-300 inline-flex cursor-not-allowed">
                                                <FileText size={14} />
                                            </span>
                                        )}
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setModal({ type: 'view', app })}
                                            icon={Eye}
                                            className="text-slate-400 p-2 hover:bg-indigo-50 hover:text-indigo-600"
                                        />
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setModal({ type: 'status', app })}
                                            icon={Activity}
                                            className="text-slate-400 p-2 hover:bg-slate-100 hover:text-slate-900"
                                        />
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setModal({ type: 'delete', app })}
                                            icon={Trash2}
                                            className="text-red-400 p-2 hover:bg-red-50"
                                        />
                                    </div>
                                </td>
                            </tr>
                        )}
                        emptyMessage="No application cycles detected in the current stream."
                    />
                </Card>

                {/* Pagination */}
                {pages > 1 && (
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="h-1 w-20 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${(page / pages) * 100}%` }} />
                            </div>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Flux <span className="text-indigo-600">{page}</span> of {pages}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} variant="ghost" size="sm" className="bg-white border border-slate-100 rounded-xl" icon={ChevronLeft} />
                            <Button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} variant="ghost" size="sm" className="bg-white border border-slate-100 rounded-xl" icon={ChevronRight} />
                        </div>
                    </div>
                )}
            </div>

            {/* View Modal */}
            {modal && modal.type === 'view' && (
                <Modal isOpen={true} onClose={() => setModal(null)} title="Candidate Intel" icon={User}>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <div className="w-16 h-16 rounded-2xl bg-white text-indigo-600 flex items-center justify-center font-black text-2xl border border-slate-100 shadow-sm">
                                {modal.app.student.name.charAt(0)}
                            </div>
                            <div>
                                <h4 className="text-lg font-black text-slate-900 leading-none">{modal.app.student.name}</h4>
                                <p className="text-xs font-bold text-slate-400 mt-1">{modal.app.student.email}</p>
                                <div className="mt-2">
                                    <Badge variant="neutral" className="text-[7px] uppercase tracking-widest">ID: {modal.app._id.slice(-6)}</Badge>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-3 bg-white border border-slate-100 rounded-xl">
                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Applied For</p>
                                    <p className="text-[11px] font-black text-slate-900 truncate">{modal.app.internship.title}</p>
                                </div>
                                <div className="p-3 bg-white border border-slate-100 rounded-xl">
                                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Current Stage</p>
                                    <p className="text-[11px] font-black text-indigo-600">{modal.app.status}</p>
                                </div>
                            </div>

                            <div className="p-3 bg-white border border-slate-100 rounded-xl">
                                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Resume</p>
                                {modal.app.student?.resume ? (
                                    <a href={`http://localhost:5000${modal.app.student.resume}`} target="_blank" rel="noopener noreferrer" download className="text-[11px] font-black text-blue-600 hover:underline flex items-center gap-2">
                                        <FileText size={12} />
                                        Download Resume (PDF)
                                    </a>
                                ) : (
                                    <p className="text-[11px] font-bold text-slate-400 flex items-center gap-2">
                                        <FileText size={12} />
                                        No resume uploaded
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-3 pt-4 border-t border-slate-50">
                            <Button variant="primary" className="flex-1 font-black" onClick={() => setModal({ type: 'status', app: modal.app })}>Update Stage</Button>
                            <Button variant="ghost" className="flex-1 font-black" onClick={() => setModal(null)}>Dismiss</Button>
                        </div>
                    </div>
                </Modal>
            )}

            {/* Status Modal */}
            {modal && modal.type === 'status' && (
                <Modal isOpen={true} onClose={() => setModal(null)} title="Instruction Override" icon={Activity}>
                    <div className="space-y-1 bg-white border border-slate-100 rounded-2xl overflow-hidden divide-y divide-slate-50">
                        {['Applied', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected'].map(s => (
                            <StatusOption key={s} status={s} current={modal.app.status} onClick={(ns) => handleUpdateStatus(modal.app._id, ns)} />
                        ))}
                    </div>
                </Modal>
            )}

            {/* Delete Modal */}
            {modal && modal.type === 'delete' && (
                <Modal isOpen={true} onClose={() => setModal(null)} title="Confirm Redaction" icon={Trash2}>
                    <div className="space-y-6">
                        <p className="text-slate-500 font-medium italic text-sm leading-relaxed">
                            Terminate application cycle for <span className="text-slate-900 font-bold">"{modal.app.student.name}"</span>?
                            This will purge all submission metadata.
                        </p>
                        <div className="flex gap-3">
                            <Button variant="ghost" className="flex-1 font-black" onClick={() => setModal(null)}>Abort</Button>
                            <Button variant="danger" className="flex-1 font-black shadow-lg" onClick={() => handleDelete(modal.app._id)}>Execute Purge</Button>
                        </div>
                    </div>
                </Modal>
            )}

            {/* Notifications */}
            {toast && (
                <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl animate-in slide-in-from-right duration-500 z-[100] border-l-4 border-indigo-500 flex items-center gap-3">
                    <Activity size={16} className="text-indigo-400" />
                    {toast}
                </div>
            )}
        </AdminLayout>
    );
};

export default ManageApplications;
