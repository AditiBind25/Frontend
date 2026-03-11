import React, { useState } from 'react';
import { useNavigate, useLocation, Link, NavLink } from 'react-router-dom';
import Modal from '../components/shared/Modal';
import NotificationBell from '../components/shared/NotificationBell';
import {
    LayoutDashboard, Users, Building2, Briefcase, FileText,
    BarChart2, Flag, Settings, LogOut, ChevronDown, ChevronRight,
    Menu, X, User, Search, MessageSquare, Sparkles
} from 'lucide-react';

const navItems = [
    {
        label: 'Dashboard',
        icon: LayoutDashboard,
        path: '/admin/dashboard',
    },
    {
        label: 'Manage Users',
        icon: Users,
        path: '/admin/users?role=student',
        // Support for sub-labels if needed, but keeping it flat for sidebar simplicity
    },
    { label: 'Internships', icon: Briefcase, path: '/admin/internships' },
    { label: 'Applications', icon: FileText, path: '/admin/applications' },
    { label: 'Analytics', icon: BarChart2, path: '/admin/analytics' },
    { label: 'Reports', icon: Flag, path: '/admin/reports' },
    { label: 'Feedback', icon: MessageSquare, path: '/admin/feedback' },
    { label: 'Experiences', icon: Sparkles, path: '/admin/experiences' },
    { label: 'Settings', icon: Settings, path: '/admin/settings' },
];

const AdminLayout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const adminName = localStorage.getItem('adminName') || 'Admin';

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-[#0F172A] text-slate-300">
            {/* Logo Section */}
            <div className="flex items-center gap-3 px-6 py-8 border-b border-slate-800/40">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/20">
                    <span className="text-white font-black text-sm">IH</span>
                </div>
                {!collapsed && (
                    <div className="animate-in fade-in slide-in-from-left-2 duration-500">
                        <p className="text-white font-black text-lg tracking-tight">InternHub</p>
                        <p className="text-indigo-400 text-[10px] font-black uppercase tracking-widest mt-0.5">Admin Panel</p>
                    </div>
                )}
            </div>

            {/* Navigation Section */}
            <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto custom-scrollbar">
                {navItems.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.path}
                        className={({ isActive }) => `
                            flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 group
                            ${isActive
                                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20'
                                : 'hover:bg-slate-800/50 hover:text-white text-slate-400'}
                        `}
                    >
                        <item.icon size={20} className="shrink-0 group-hover:scale-110 transition-transform duration-300" />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="p-4 border-t border-slate-800/40 space-y-2">
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="hidden lg:flex w-full items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-all duration-300 text-sm font-bold"
                >
                    {collapsed ? <ChevronRight size={20} /> : <ChevronDown size={20} className="rotate-90" />}
                    {!collapsed && <span>Collapse Menu</span>}
                </button>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 text-sm font-black uppercase tracking-widest mt-2"
                >
                    <LogOut size={20} />
                    {!collapsed && <span>Logout</span>}
                </button>
            </div>
        </div>
    );

    return (
        <div className="flex h-screen bg-slate-50 font-sans overflow-hidden text-slate-900">
            {/* Desktop Sidebar */}
            <aside
                className={`hidden lg:flex flex-col bg-[#0F172A] transition-all duration-500 ease-in-out border-r border-slate-800 z-50 ${collapsed ? 'w-24' : 'w-64'
                    }`}
            >
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar */}
            {mobileOpen && (
                <div className="fixed inset-0 z-[100] lg:hidden flex">
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setMobileOpen(false)} />
                    <aside className="relative left-0 top-0 h-full w-64 bg-[#0F172A] shadow-2xl animate-in slide-in-from-left duration-500">
                        <SidebarContent />
                    </aside>
                </div>
            )}

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Simplified Top Navbar */}
                <header className="h-20 bg-white border-b border-slate-200 px-6 lg:px-10 flex items-center justify-between flex-shrink-0 z-40 sticky top-0">
                    <div className="flex items-center gap-6 flex-1">
                        <button
                            className="lg:hidden p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
                            onClick={() => setMobileOpen(true)}
                        >
                            <Menu size={24} />
                        </button>

                        <div className="hidden sm:block">
                            <h1 className="text-xl font-black text-slate-900 tracking-tight">InternHub <span className="text-indigo-600">Admin</span></h1>
                        </div>

                        {/* Global Search Bar */}
                        <div className="max-w-md w-full ml-4 hidden md:block group relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search everything..."
                                className="w-full bg-slate-100 border-none rounded-2xl py-2.5 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-indigo-600/20 outline-none transition-all placeholder:text-slate-400"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <NotificationBell />

                        <div className="flex items-center gap-4 group cursor-pointer pl-4 border-l border-slate-100">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-black text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{adminName}</p>
                                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Administrator</p>
                            </div>
                            <div className="w-11 h-11 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-xl shadow-indigo-600/20 group-hover:scale-110 transition-transform duration-300 ring-2 ring-transparent group-hover:ring-indigo-100">
                                <User size={22} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Viewport */}
                <main className="flex-1 overflow-y-auto p-6 lg:p-10 bg-slate-50/50">
                    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-700">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
