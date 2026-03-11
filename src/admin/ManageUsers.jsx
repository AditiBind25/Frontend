import React, { useState, useEffect, useCallback } from 'react';
import { Search, Trash2, Ban, CheckCircle, ChevronLeft, ChevronRight, AlertTriangle, X, ShieldAlert, UserCheck, Shield, Edit3, Plus, Mail, User, Lock, Briefcase, Activity } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { useLocation } from 'react-router-dom';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import Button from '../components/shared/Button';
import Table from '../components/shared/Table';
import Modal from '../components/shared/Modal';

const API = 'http://localhost:5000/api/admin';

const UserFormModal = ({ isOpen, onClose, onSubmit, initialData = null, loading = false }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student'
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || '',
                email: initialData.email || '',
                role: initialData.role || 'student',
                password: '' // Don't show password
            });
        } else {
            setFormData({ name: '', email: '', password: '', role: 'student' });
        }
    }, [initialData, isOpen]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={initialData ? 'Update Profile' : 'Provision Account'}
            icon={initialData ? Edit3 : Plus}
        >
            <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-5">
                <div className="space-y-4">
                    <div className="relative group">
                        <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" />
                        <input
                            required
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Full Legal Name"
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        />
                    </div>
                    <div className="relative group">
                        <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" />
                        <input
                            required
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Corporate Email Address"
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        />
                    </div>
                    {!initialData && (
                        <div className="relative group">
                            <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" />
                            <input
                                required
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Security Credentials"
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            />
                        </div>
                    )}
                    <div className="relative group">
                        <Briefcase size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" />
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none transition-all"
                        >
                            <option value="student">Student Identity</option>
                            <option value="company">Corporate Entity</option>
                            <option value="admin">System Administrator</option>
                        </select>
                    </div>
                </div>
                <div className="flex gap-3 pt-4 border-t border-slate-50 mt-6">
                    <Button variant="ghost" className="flex-1 font-black" type="button" onClick={onClose}>Abort</Button>
                    <Button variant="primary" className="flex-1 font-black shadow-lg shadow-indigo-600/20" type="submit" loading={loading}>
                        {initialData ? 'Patch Identity' : 'Execute Provision'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

const ManageUsers = () => {
    const location = useLocation();
    const queryRole = new URLSearchParams(location.search).get('role') || 'student';

    const [activeTab, setActiveTab] = useState(queryRole);
    const [users, setUsers] = useState([]);
    const [total, setTotal] = useState(0);
    const [pages, setPages] = useState(1);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [modal, setModal] = useState(null); // { type: 'delete'|'block'|'form', user }
    const [toast, setToast] = useState('');

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(''), 3000);
    };

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const params = new URLSearchParams({ role: activeTab, page, limit: 10 });
            if (search) params.append('search', search);
            const res = await fetch(`${API}/users?${params}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (data.success) {
                setUsers(data.users);
                setTotal(data.total);
                setPages(data.pages);
            }
        } catch {
            showToast('Operational sync failure');
        } finally {
            setLoading(false);
        }
    }, [activeTab, page, search]);

    useEffect(() => { fetchUsers(); }, [fetchUsers]);
    useEffect(() => { setActiveTab(queryRole); setPage(1); }, [queryRole]);

    const handleFormSubmit = async (formData) => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const isEdit = modal.type === 'form' && modal.user;
            const url = isEdit ? `${API}/users/${modal.user._id}` : `${API}/users`;
            const res = await fetch(url, {
                method: isEdit ? 'PATCH' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });
            const result = await res.json();
            if (result.success) {
                showToast(isEdit ? 'Identity successfully patched' : 'Provisioning sequence complete');
                setModal(null);
                fetchUsers();
            } else {
                showToast(result.message || 'Operation rejected');
            }
        } catch {
            showToast('Gateway refusal');
        } finally {
            setLoading(false);
        }
    };

    const handleBlock = async (userId) => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API}/users/${userId}/block`, {
                method: 'PATCH',
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (data.success) {
                showToast(data.message);
                fetchUsers();
            }
        } catch { showToast('Security override failed'); }
        setModal(null);
    };

    const handleDelete = async (userId) => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API}/users/${userId}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (data.success) {
                showToast('Entity redacted successfully');
                fetchUsers();
            }
        } catch { showToast('Purge sequence failed'); }
        setModal(null);
    };

    return (
        <AdminLayout>
            <div className="space-y-8 pb-10">
                {/* Compact Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1">
                            <Shield size={12} />
                            Governance Protocol
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Identity <span className="text-indigo-600">Access</span></h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="px-5 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm hidden sm:flex items-center gap-3">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Pool</span>
                            <span className="text-lg font-black text-slate-900 leading-none">{total}</span>
                        </div>
                    </div>
                </header>

                {/* Sub-filtering and Search Row */}
                <div className="flex flex-col lg:flex-row items-center gap-4">
                    <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl w-full lg:w-fit">
                        {['student', 'company', 'admin'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => { setActiveTab(tab); setPage(1); setSearch(''); }}
                                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${activeTab === tab
                                    ? 'bg-white text-indigo-600 shadow-sm'
                                    : 'text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                <span>{tab}s</span>
                                {activeTab === tab && <div className="w-1 h-1 rounded-full bg-indigo-500 animate-pulse" />}
                            </button>
                        ))}
                    </div>

                    <div className="relative flex-1 w-full group">
                        <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Master Search Intelligence..."
                            value={search}
                            onChange={e => { setSearch(e.target.value); setPage(1); }}
                            className="w-full pl-14 pr-12 py-3.5 rounded-2xl border border-slate-50 bg-white shadow-sm font-bold text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-300"
                        />
                        {search && (
                            <button onClick={() => setSearch('')} className="absolute right-5 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 rounded-lg text-slate-400">
                                <X size={14} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Main Identity Table */}
                <Card className="p-0 overflow-hidden border-none shadow-sm rounded-[2rem] bg-white">
                    <Table
                        headers={[
                            { label: 'User' },
                            { label: 'Gmail' },
                            { label: 'Status' },
                            { label: 'Registed Date' },
                            { label: 'Actions', className: 'text-center' }
                        ]}
                        data={users}
                        loading={loading}
                        renderRow={(user) => (
                            <tr key={user._id} className="hover:bg-slate-50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black group-hover:scale-110 duration-300">
                                            {(user.name || user.email || '?').charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-900 text-xs tracking-tight">{user.name || 'Incognito Entity'}</p>
                                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">{user.role}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-slate-500 font-bold text-[11px] truncate max-w-[180px]">
                                        <Mail size={12} className="text-slate-300" />
                                        {user.email}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <Badge
                                        variant={user.isBlocked ? 'danger' : 'success'}
                                        dot
                                        className="font-black text-[7px] tracking-widest uppercase"
                                    >
                                        {user.isBlocked ? 'Blocked' : 'Active'}
                                    </Badge>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                                        {new Date(user.createdAt).toLocaleDateString('en-GB')}
                                    </p>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setModal({ type: 'form', user })}
                                            icon={Edit3}
                                            className="text-slate-400 hover:text-indigo-600 p-2"
                                        />
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setModal({ type: 'block', userId: user._id, userName: user.name || user.email, isBlocked: user.isBlocked })}
                                            icon={user.isBlocked ? UserCheck : Ban}
                                            className={user.isBlocked ? 'text-emerald-500 p-2' : 'text-orange-400 p-2'}
                                        />
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setModal({ type: 'delete', userId: user._id, userName: user.name || user.email })}
                                            icon={Trash2}
                                            className="text-red-400 p-2"
                                        />
                                    </div>
                                </td>
                            </tr>
                        )}
                        emptyMessage="No identity matching the current pattern detected."
                    />
                </Card>

                {/* Streamlined Pagination */}
                {pages > 1 && (
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="h-1 w-20 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${(page / pages) * 100}%` }} />
                            </div>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Node <span className="text-indigo-600">{page}</span> of {pages}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                variant="ghost"
                                size="sm"
                                className="bg-white border border-slate-100 rounded-xl"
                                icon={ChevronLeft}
                            />
                            <Button
                                onClick={() => setPage(p => Math.min(pages, p + 1))}
                                disabled={page === pages}
                                variant="ghost"
                                size="sm"
                                className="bg-white border border-slate-100 rounded-xl"
                                icon={ChevronRight}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Action Modals */}
            {modal && modal.type !== 'form' && (
                <Modal
                    isOpen={!!modal}
                    onClose={() => setModal(null)}
                    title={modal.type === 'delete' ? 'Confirm Account Purge' : 'Access Override'}
                    icon={modal.type === 'delete' ? Trash2 : ShieldAlert}
                >
                    <div className="space-y-6">
                        <p className="text-slate-500 font-medium italic text-sm leading-relaxed">
                            {modal.type === 'delete'
                                ? `Initiating permanent redaction for "${modal.userName}". This operation will purge all associated metadata from the system flux.`
                                : `Identity status override: Adjusting platform privileges for "${modal.userName}" to ${modal.isBlocked ? 'ACCESS_GRANTED' : 'ACCESS_REVOKED'}.`
                            }
                        </p>
                        <div className="flex gap-3">
                            <Button variant="ghost" className="flex-1 font-black" onClick={() => setModal(null)}>Abort</Button>
                            <Button
                                variant={modal.type === 'delete' ? 'danger' : 'primary'}
                                className="flex-1 font-black shadow-lg"
                                onClick={() => modal.type === 'delete' ? handleDelete(modal.userId) : handleBlock(modal.userId)}
                            >
                                Execute Instruction
                            </Button>
                        </div>
                    </div>
                </Modal>
            )}

            {/* Redesigned Form Modal */}
            {modal && modal.type === 'form' && (
                <UserFormModal
                    isOpen={true}
                    onClose={() => setModal(null)}
                    onSubmit={handleFormSubmit}
                    initialData={modal.user}
                    loading={loading}
                />
            )}

            {/* Premium Notification Flux */}
            {toast && (
                <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-2xl animate-in slide-in-from-right duration-500 z-[100] border-l-4 border-indigo-500 flex items-center gap-3">
                    <Activity size={16} className="text-indigo-400" />
                    {toast}
                </div>
            )}
        </AdminLayout>
    );
};

export default ManageUsers;
