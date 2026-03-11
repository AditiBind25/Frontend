import React from 'react';

const Card = ({
    children,
    title,
    subtitle,
    headerAction,
    footer,
    className = '',
    noPadding = false,
    hoverable = true
}) => {
    return (
        <div className={`bg-white border border-slate-100 rounded-[2rem] shadow-sm ${hoverable ? 'hover:shadow-md transition-shadow' : ''} ${className}`}>
            {(title || subtitle || headerAction) && (
                <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
                    <div>
                        {title && <h3 className="text-lg font-bold text-slate-900">{title}</h3>}
                        {subtitle && <p className="text-sm text-slate-500 font-medium italic">{subtitle}</p>}
                    </div>
                    {headerAction && <div>{headerAction}</div>}
                </div>
            )}
            <div className={`${noPadding ? '' : 'p-6'}`}>
                {children}
            </div>
            {footer && (
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 rounded-b-[2rem]">
                    {footer}
                </div>
            )}
        </div>
    );
};

export default Card;
