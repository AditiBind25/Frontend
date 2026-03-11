import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, UserCircle, Search, FileText, Bookmark,
    Settings, LogOut, Menu, X, ChevronLeft, ChevronRight, Bell, User
} from 'lucide-react';
import NotificationBell from '../components/shared/NotificationBell';
import Footer from '../components/Footer';

const StudentLayout = ({ children }) => {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        { label: 'Dashboard', icon: LayoutDashboard, path: '/student/dashboard' },
        { label: 'Profile', icon: UserCircle, path: '/student/profile' },
        { label: 'Browse Internships', icon: Search, path: '/student/search' },
        { label: 'My Applications', icon: FileText, path: '/student/status' },
        { label: 'Saved', icon: Bookmark, path: '/student/saved' },
        { label: 'Settings', icon: Settings, path: '/student/settings' },
    ];

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-slate-900 text-slate-300">
            {/* Brand */}
            <div className="flex items-center gap-3 px-6 py-8 border-b border-slate-800">
                <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-600/20">
                    <span className="text-white font-bold text-sm">IH</span>
                </div>
                {!collapsed && (
                    <div className="animate-in fade-in duration-300">
                        <p className="text-white font-black text-base tracking-tight leading-none">InternHub</p>
                        <p className="text-indigo-400 text-[10px] font-black uppercase tracking-widest mt-1">Student Portal</p>
                    </div>
                )}
            </div>

            {/* Nav */}
            <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto font-bold text-sm">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300
              ${isActive
                                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30'
                                : 'hover:bg-slate-800 hover:text-white text-slate-400'}
            `}
                    >
                        <item.icon size={20} className="flex-shrink-0" />
                        {!collapsed && <span>{item.label}</span>}
                    </NavLink>
                ))}
            </nav>

            {/* Footer / Logout */}
            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-4 rounded-2xl font-bold text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300"
                >
                    <LogOut size={20} className="flex-shrink-0" />
                    {!collapsed && <span>Sign Out</span>}
                </button>
            </div>
        </div>
    );

    return (
        <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
            {/* Desktop Sidebar */}
            <aside
                className={`hidden md:flex flex-col border-r border-slate-200 transition-all duration-500 ease-in-out ${collapsed ? 'w-24' : 'w-72'}`}
            >
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 md:hidden flex">
                    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setMobileMenuOpen(false)} />
                    <div className="relative w-72 h-full shadow-2xl animate-in slide-in-from-left duration-500">
                        <SidebarContent />
                        <button
                            onClick={() => setMobileMenuOpen(false)}
                            className="absolute top-4 right-[-60px] p-2 bg-white rounded-xl shadow-lg md:hidden text-slate-600"
                        >
                            <X size={24} />
                        </button>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Top Navbar */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 md:px-10 flex-shrink-0 z-10 shadow-sm">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="md:hidden p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"
                        >
                            <Menu size={24} />
                        </button>
                        <button
                            onClick={() => setCollapsed(!collapsed)}
                            className="hidden md:flex p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-blue-600 transition-all duration-300"
                        >
                            <Menu size={20} />
                        </button>

                        <div className="hidden sm:block">
                            <h1 className="text-xl font-black text-slate-900 tracking-tight">
                                {navItems.find(item => location.pathname === item.path)?.label || 'Dashboard'}
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <NotificationBell />

                        <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block"></div>

                        <div className="flex items-center gap-4 pl-2 group cursor-pointer">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-black text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">Student Portal</p>
                                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Active Workspace</p>
                            </div>
                            <div className="w-11 h-11 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-xl shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300 ring-2 ring-transparent group-hover:ring-indigo-100">
                                <User size={22} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto scroll-smooth bg-slate-50/50 flex flex-col">
                    <div className="flex-1 p-6 md:p-10">
                        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
                            {children}
                        </div>
                    </div>
                    <Footer />
                </div>
            </main>
        </div>
    );
};

export default StudentLayout;
