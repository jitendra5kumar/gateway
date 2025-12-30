import React from 'react';

const Input = ({ label, className = '', ...props }) => {
    return (
        <div className={`space-y-1 ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-slate-700">
                    {label}
                </label>
            )}
            <input
                className="block w-full px-4 py-3 rounded-xl border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm placeholder-slate-400 text-slate-900"
                {...props}
            />
        </div>
    );
};

export default Input;
