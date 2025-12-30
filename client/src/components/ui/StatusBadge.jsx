import React from 'react';

const StatusBadge = ({ status }) => {
    const styles = {
        completed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        success: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        pending: 'bg-amber-100 text-amber-700 border-amber-200',
        rejected: 'bg-rose-100 text-rose-700 border-rose-200',
        failed: 'bg-rose-100 text-rose-700 border-rose-200',
        expired: 'bg-slate-100 text-slate-700 border-slate-200',
    };

    return (
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${styles[status] || styles.pending}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
