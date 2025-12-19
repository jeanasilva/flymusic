import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    color?: string;
}

export const Badge: React.FC<BadgeProps> = ({
    children,
    color = "bg-slate-100 text-slate-600"
}) => (
    <span className={`px-2 py-1 rounded-md text-[10px] uppercase font-bold tracking-wide ${color}`}>
        {children}
    </span>
);
