import React from 'react';

const Badge = ({
    children,
    variant = 'neutral',
    className = '',
    dot = false
}) => {
    const variants = {
        primary: "bg-indigo-50 text-indigo-700 border-indigo-100",
        success: "bg-emerald-50 text-emerald-700 border-emerald-100",
        warning: "bg-amber-50 text-amber-700 border-amber-100",
        danger: "bg-red-50 text-red-700 border-red-100",
        info: "bg-blue-50 text-blue-700 border-blue-100",
        neutral: "bg-slate-50 text-slate-600 border-slate-200"
    };

    const dots = {
        primary: "bg-indigo-500",
        success: "bg-emerald-500",
        warning: "bg-amber-500",
        danger: "bg-red-500",
        info: "bg-blue-500",
        neutral: "bg-slate-400"
    };

    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border ${variants[variant]} ${className}`}>
            {dot && <span className={`w-1.5 h-1.5 rounded-full ${dots[variant]}`} />}
            {children}
        </span>
    );
};

export default Badge;
