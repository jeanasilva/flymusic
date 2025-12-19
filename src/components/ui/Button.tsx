'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps {
    children?: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'ghost' | 'accent' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    onClick?: () => void;
    icon?: LucideIcon;
    type?: 'button' | 'submit' | 'reset';
}

const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base"
};

const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30",
    secondary: "bg-white text-slate-900 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm hover:shadow-md",
    ghost: "text-slate-500 hover:text-slate-900 hover:bg-slate-100",
    accent: "bg-purple-600 text-white hover:bg-purple-700 shadow-md shadow-purple-500/30",
    danger: "bg-red-50 text-red-600 border border-red-100 hover:bg-red-100"
};

export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    icon: Icon,
    type = 'button'
}) => {
    const baseStyle = "font-semibold transition-all duration-300 flex items-center justify-center gap-2 rounded-xl active:scale-95 transform cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

    const isIconOnly = !children && Icon;
    const paddingStyle = isIconOnly
        ? {
            sm: "p-1.5",
            md: "p-2.5",
            lg: "p-3.5"
        }[size]
        : sizes[size];

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyle} ${paddingStyle} ${variants[variant]} ${className}`}
        >
            {Icon && <Icon size={size === 'sm' ? 14 : 18} />}
            {children}
        </button>
    );
};
