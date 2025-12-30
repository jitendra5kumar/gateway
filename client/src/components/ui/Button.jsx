import React from 'react';
import { Loader2 } from 'lucide-react';

const Button = ({
    children,
    variant = 'primary',
    className = '',
    isLoading = false,
    disabled = false,
    size = 'md',
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center border border-slate-200 font-medium rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

    const sizes = {
        sm: "px-3 py-1.5 text-xs",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg"
    };

    const variants = {
        primary: "border-transparent text-white bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 focus:ring-primary-500",
        secondary: "border-transparent text-primary-700 bg-primary-100 hover:bg-primary-200 focus:ring-primary-500",
        outline: "border-primary-200 text-primary-700 bg-white hover:bg-primary-50 focus:ring-primary-500",
        ghost: "border-transparent text-primary-600 hover:bg-primary-50 hover:text-primary-700 shadow-none hover:shadow-none"
    };

    return (
        <button
            className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : null}
            {children}
        </button>
    );
};

export default Button;
