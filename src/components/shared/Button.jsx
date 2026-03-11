import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    icon: Icon,
    loading = false,
    disabled = false,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center font-bold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200",
        secondary: "bg-slate-100 hover:bg-slate-200 text-slate-700",
        outline: "border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50",
        danger: "bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-100",
        ghost: "text-slate-500 hover:bg-slate-100",
        white: "bg-white text-indigo-600 hover:bg-slate-50 shadow-md"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-xs rounded-xl gap-1.5",
        md: "px-6 py-2.5 text-sm rounded-2xl gap-2",
        lg: "px-8 py-3.5 text-base rounded-[1.25rem] gap-2.5"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : Icon && (
                <Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 18} />
            )}
            {children}
        </button>
    );
};

export default Button;
