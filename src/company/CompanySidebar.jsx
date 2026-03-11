import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    LayoutDashboard, PlusCircle, Briefcase, Users,
    BarChart3, Settings, LogOut, Building2, Menu, ChevronRight
} from "lucide-react";

const CompanySidebar = () => {
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);

    const menuItems = [
        { title: "Dashboard", path: "/company/dashboard", icon: LayoutDashboard },
        { title: "Post Internship", path: "/company/post", icon: PlusCircle },
        { title: "Manage Internships", path: "/company/manage", icon: Briefcase },
        { title: "Applications", path: "/company/applicants", icon: Users },
        { title: "Analytics", path: "/company/analytics", icon: BarChart3 },
        { title: "Settings", path: "/company/settings", icon: Settings },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <aside
            className={`min-h-screen bg-slate-900 text-slate-300 flex flex-col sticky top-0 transition-all duration-500 ease-in-out border-r border-slate-800 shadow-2xl flex-shrink-0 z-20 ${collapsed ? 'w-24' : 'w-72'}`}
        >
            {/* Logo Section */}
            <div className="px-6 py-8 border-b border-slate-800 flex items-center gap-3">
                <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-600/20">
                    <span className="text-white font-black text-sm">IH</span>
                </div>
                {!collapsed && (
                    <div className="animate-in fade-in duration-300">
                        <p className="text-white font-black text-base tracking-tight leading-none">InternHub</p>
                        <p className="text-indigo-400 text-[10px] font-black uppercase tracking-widest mt-1 text-nowrap">Recruiter Terminal</p>
                    </div>
                )}
            </div>

            {/* Menu Section */}
            <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto scrollbar-hide text-sm font-bold mt-4">
                {menuItems.map((item) => {
                    const active = isActive(item.path);
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group
                ${active
                                    ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/30"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}
                        >
                            <Icon size={20} className={`${active ? "text-white" : "text-slate-400 group-hover:text-indigo-400"} transition-colors flex-shrink-0`} />
                            {!collapsed && <span className="text-nowrap">{item.title}</span>}
                        </Link>
                    );
                })}
            </nav>

            {/* Footer / Collapse Section */}
            <div className="p-4 border-t border-slate-800 space-y-2">
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-indigo-400 hover:bg-slate-800/50 rounded-2xl transition-all duration-300 font-bold text-xs uppercase tracking-widest"
                >
                    <Menu size={20} className="flex-shrink-0" />
                    {!collapsed && <span>Compact View</span>}
                </button>
                <button
                    onClick={() => {
                        localStorage.clear();
                        window.location.href = "/login";
                    }}
                    className="w-full flex items-center gap-3 px-4 py-4 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-2xl transition-all duration-300 font-bold text-sm"
                >
                    <LogOut size={20} className="flex-shrink-0" />
                    {!collapsed && <span>System Logout</span>}
                </button>
            </div>
        </aside>
    );
};

export default CompanySidebar;
