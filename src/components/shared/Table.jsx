import React from 'react';

const Table = ({
    headers = [],
    data = [],
    renderRow,
    loading = false,
    emptyMessage = "No data available",
    className = ""
}) => {
    return (
        <div className={`bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden ${className}`}>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr>
                            {headers.map((header, i) => (
                                <th
                                    key={i}
                                    className={`px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest ${header.className || ''}`}
                                >
                                    {header.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {loading ? (
                            [...Array(3)].map((_, i) => (
                                <tr key={i} className="animate-pulse">
                                    {headers.map((_, j) => (
                                        <td key={j} className="px-6 py-4">
                                            <div className="h-4 bg-slate-100 rounded-full w-full" />
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : data.length === 0 ? (
                            <tr>
                                <td colSpan={headers.length} className="px-6 py-12 text-center text-slate-400 font-medium italic">
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            data.map((item, i) => renderRow(item, i))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Table;
