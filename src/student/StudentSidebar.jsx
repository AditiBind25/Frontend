import React from "react";
import { Link, useLocation } from "react-router-dom";

const StudentSidebar = () => {
    const location = useLocation();

    const menuItems = [
        { title: "My Dashboard", path: "/student/dashboard", icon: "🏠" },
        { title: "My Profile", path: "/student/profile", icon: "👤" },
        { title: "Search Internships", path: "/student/search", icon: "🔍" },
        { title: "Applications", path: "/student/status", icon: "📝" },
    ];

    return (
        <div className="bg-white border-end shadow-sm" style={{ width: "260px", minHeight: "calc(100vh - 70px)", position: "sticky", top: "70px" }}>
            <div className="p-4 border-bottom bg-primary bg-opacity-10">
                <h5 className="mb-0 fw-bold text-primary">Student Center</h5>
            </div>
            <div className="p-3">
                <ul className="nav nav-pills flex-column gap-2">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <li key={item.path} className="nav-item">
                                <Link
                                    to={item.path}
                                    className={`nav-link d-flex align-items-center gap-3 py-3 px-4 rounded-4 transition-all ${isActive
                                            ? "active shadow-sm fw-bold"
                                            : "text-secondary hover-bg-light"
                                        }`}
                                >
                                    <span className="fs-5">{item.icon}</span>
                                    {item.title}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

export default StudentSidebar;
