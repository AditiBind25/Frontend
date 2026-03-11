import React, { useState, useEffect, useRef } from "react";
import { Bell, Check, Trash2, Clock, Inbox } from "lucide-react";
import axios from "axios";
import { Link } from "react-router-dom";
import Badge from "./Badge";

const NotificationBell = () => {
    const [notifications, setNotifications] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const fetchNotifications = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) return;
            const res = await axios.get("http://localhost:5000/api/notifications", {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.data.success) {
                setNotifications(res.data.notifications);
            }
        } catch (err) {
            console.error("Failed to fetch notifications", err);
        }
    };

    useEffect(() => {
        fetchNotifications();

        // Polling every 30 seconds for new notifications
        const interval = setInterval(fetchNotifications, 30000);

        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            clearInterval(interval);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const unreadCount = notifications.filter((n) => !n.isRead).length;

    const markAsRead = async (id) => {
        try {
            const token = localStorage.getItem("token");
            await axios.patch(`http://localhost:5000/api/notifications/${id}/read`, {}, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
        } catch (err) {
            console.error(err);
        }
    };

    const deleteNotification = async (id, e) => {
        e.stopPropagation();
        try {
            const token = localStorage.getItem("token");
            await axios.delete(`http://localhost:5000/api/notifications/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setNotifications(notifications.filter(n => n._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2.5 rounded-xl text-slate-400 hover:bg-slate-100 transition-all group focus:outline-none"
            >
                <Bell size={20} className="group-hover:text-indigo-600 transition-colors" />
                {unreadCount > 0 && (
                    <span className="absolute top-2.5 right-2.5 w-4 h-4 bg-indigo-600 text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white animate-in zoom-in duration-300">
                        {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 md:-right-4 mt-3 w-[calc(100vw-2rem)] sm:w-64 md:w-72 bg-white rounded-[2rem] border border-slate-100 shadow-2xl z-[1000] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
                        <div>
                            <h3 className="text-sm font-black text-slate-900 tracking-tight">Protocol Notifications</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Real-time Terminal Alerts</p>
                        </div>
                        {unreadCount > 0 && (
                            <Badge variant="info" className="text-[9px] px-2 py-0.5">{unreadCount} New</Badge>
                        )}
                    </div>

                    <div className="max-h-[400px] overflow-y-auto scrollbar-hide">
                        {notifications.length > 0 ? (
                            notifications.map((n) => (
                                <div
                                    key={n._id}
                                    onClick={() => markAsRead(n._id)}
                                    className={`px-6 py-4 flex gap-4 hover:bg-slate-50 transition-colors cursor-pointer group relative ${!n.isRead ? "bg-indigo-50/30" : ""}`}
                                >
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${!n.isRead ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-400"}`}>
                                        <Bell size={16} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className={`text-xs leading-relaxed ${!n.isRead ? "font-bold text-slate-800" : "text-slate-500"}`}>
                                            {n.message}
                                        </p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <Clock size={10} className="text-slate-300" />
                                            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
                                                {new Date(n.createdAt).toLocaleDateString('en-GB')}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={(e) => deleteNotification(n._id, e)}
                                        className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-50 text-red-400 rounded-lg transition-all"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                    {!n.isRead && (
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-indigo-600 rounded-full group-hover:hidden" />
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="py-12 flex flex-col items-center justify-center text-slate-400 gap-3">
                                <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center">
                                    <Inbox size={24} className="text-slate-200" />
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-widest italic">Signal Archive Empty</p>
                            </div>
                        )}
                    </div>

                    {notifications.length > 0 && (
                        <div className="p-4 bg-slate-50/50 border-t border-slate-50 text-center text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                            Live Feed Synchronized
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default NotificationBell;
