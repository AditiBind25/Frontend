import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle, XCircle, Trash2, Search, ChevronLeft, ChevronRight, AlertTriangle, X, Briefcase, Building2, Calendar, LayoutGrid, List, Eye, Users, ShieldCheck, ShieldAlert, Activity } from 'lucide-react';
import AdminLayout from './AdminLayout';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import Table from '../components/shared/Table';
import Modal from '../components/shared/Modal';

const API = 'http://localhost:5000/api/admin';

const ManageInternPosts = () => {
  const [internships, setInternships] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(null); // { action, intern }
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchInternships = useCallback(async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const params = new URLSearchParams({ page, limit: 10 });
      if (search) params.append('search', search);
      if (statusFilter) params.append('status', statusFilter);
      const res = await fetch(`${API}/internships?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setInternships(data.internships);
        setTotal(data.total);
        setPages(data.pages);
      }
    } catch { showToast('Operational data sync failure'); }
    finally { setLoading(false); }
  }, [page, search, statusFilter]);

  useEffect(() => { fetchInternships(); }, [fetchInternships]);

  const handleAction = async (id, action) => {
    const token = localStorage.getItem('token');
    const url = `${API}/internships/${id}/${action}`;
    const method = action === 'delete' ? 'DELETE' : 'PATCH';
    try {
      const res = await fetch(url, { method, headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) {
        showToast(data.message || 'Action executed successfully');
        fetchInternships();
      }
    } catch { showToast('Protocol execution failed'); }
    setModal(null);
  };

  return (
    <AdminLayout>
      <div className="space-y-8 pb-10">
        {/* Compact Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">
              <Briefcase size={12} />
              Protocol Verification
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Internship <span className="text-indigo-600">Oversight</span></h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-5 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Register</span>
              <span className="text-lg font-black text-slate-900 leading-none">{total}</span>
            </div>
          </div>
        </header>

        {/* Filters Row */}
        <div className="flex flex-col lg:flex-row items-center gap-4">
          <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl w-full lg:w-fit">
            {[
              { label: 'All Protocols', value: '' },
              { label: 'Pending', value: 'pending' },
              { label: 'Approved', value: 'approved' },
              { label: 'Rejected', value: 'rejected' }
            ].map(f => (
              <button
                key={f.value}
                onClick={() => { setStatusFilter(f.value); setPage(1); }}
                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${statusFilter === f.value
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
              placeholder="Search Protocol Database..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="w-full pl-14 pr-12 py-3.5 rounded-2xl border border-slate-50 bg-white shadow-sm font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-300"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-600"><X size={14} /></button>
            )}
          </div>
        </div>

        {/* Main Records Table */}
        <Card className="p-0 overflow-hidden border-none shadow-sm rounded-[2rem] bg-white">
          <Table
            headers={[
              { label: 'Internship Logic' },
              { label: 'Talent Pool' },
              { label: 'Approval Status' },
              { label: 'Actions', className: 'text-right' }
            ]}
            data={internships}
            loading={loading}
            renderRow={(intern) => (
              <tr key={intern._id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center font-black group-hover:bg-indigo-50 group-hover:text-indigo-600 duration-300">
                      <Briefcase size={16} />
                    </div>
                    <div>
                      <p className="font-black text-slate-900 text-xs tracking-tight line-clamp-1">{intern.title}</p>
                      <div className="flex items-center gap-2 mt-0.5 text-[9px] text-slate-400 font-bold uppercase">
                        <Calendar size={10} /> {new Date(intern.createdAt).toLocaleDateString('en-GB')}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full w-fit">
                    <Users size={12} className="text-indigo-500" />
                    <span className="font-black text-slate-900 text-[11px]">{intern.applicantCount ?? 0}</span>
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Nodes</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={intern.approvalStatus === 'approved' ? 'success' : intern.approvalStatus === 'rejected' ? 'danger' : 'warning'} dot className="font-black text-[7px] tracking-widest uppercase">
                    {intern.approvalStatus}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    {intern.approvalStatus !== 'approved' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setModal({ action: 'approve', intern })}
                        icon={ShieldCheck}
                        className="text-emerald-500 p-2 hover:bg-emerald-50"
                      />
                    )}
                    {intern.approvalStatus !== 'rejected' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setModal({ action: 'reject', intern })}
                        icon={ShieldAlert}
                        className="text-orange-400 p-2 hover:bg-orange-50"
                      />
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setModal({ action: 'delete', intern })}
                      icon={Trash2}
                      className="text-red-400 p-2 hover:bg-red-50"
                    />
                  </div>
                </td>
              </tr>
            )}
            emptyMessage="No internship protocols detected in the current pattern."
          />
        </Card>

        {/* Streamlined Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-1 w-20 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${(page / pages) * 100}%` }} />
              </div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Sequence <span className="text-indigo-600">{page}</span> of {pages}</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} variant="ghost" size="sm" className="bg-white border border-slate-100 rounded-xl" icon={ChevronLeft} />
              <Button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} variant="ghost" size="sm" className="bg-white border border-slate-100 rounded-xl" icon={ChevronRight} />
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {modal && (
        <Modal
          isOpen={!!modal}
          onClose={() => setModal(null)}
          title={`Execute System Action`}
          icon={modal.action === 'delete' ? Trash2 : Activity}
        >
          <div className="space-y-6">
            <p className="text-slate-500 font-medium italic text-sm leading-relaxed">
              System protocol override for internship <span className="text-slate-900 font-bold">"{modal.intern.title}"</span>.
              {modal.action === 'delete'
                ? ' This operation will permanently redact this protocol from the platform flux. This is irreversible.'
                : ` Proceed with the ${modal.action.toUpperCase()} instruction?`
              }
            </p>
            <div className="flex gap-3">
              <Button variant="ghost" className="flex-1 font-black" onClick={() => setModal(null)}>Abort</Button>
              <Button
                variant={modal.action === 'delete' ? 'danger' : 'primary'}
                className="flex-1 font-black shadow-lg"
                onClick={() => handleAction(modal.intern._id, modal.action)}
              >
                Verify Internship
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Premium Notification Feed */}
      {toast && (
        <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl animate-in slide-in-from-right duration-500 z-[100] border-l-4 border-indigo-500 flex items-center gap-3">
          <Activity size={16} className="text-indigo-400" />
          {toast}
        </div>
      )}
    </AdminLayout>
  );
};

export default ManageInternPosts;
