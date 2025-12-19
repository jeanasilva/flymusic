import React from 'react';
import { ChevronRight } from 'lucide-react';

interface SectionHeaderProps {
    title: React.ReactNode;
    subtitle?: string;
    action?: string;
    onActionClick?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
    title,
    subtitle,
    action,
    onActionClick
}) => (
    <div className="flex justify-between items-end mb-6 animate-in slide-in-from-bottom-2 duration-700">
        <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h2>
            {subtitle && <p className="text-slate-500 mt-1">{subtitle}</p>}
        </div>
        {action && (
            <button
                onClick={onActionClick}
                className="text-indigo-600 font-medium text-sm hover:underline flex items-center gap-1 transition-colors hover:text-indigo-700"
            >
                {action} <ChevronRight size={16} />
            </button>
        )}
    </div>
);
