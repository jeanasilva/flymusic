'use client';

import React from 'react';
import {
    Search, Home, TrendingUp, Disc, FileText,
    ShieldCheck, Bell, Music2
} from 'lucide-react';
import { Button } from '@/components/ui';
import { ViewType } from '@/types';

interface HeaderProps {
    setView: (view: ViewType) => void;
    currentView: ViewType;
    setShowLogin: (show: boolean) => void;
}

const navItems = [
    { id: 'home' as ViewType, label: 'Início', icon: Home },
    { id: 'tops' as ViewType, label: 'Tops', icon: TrendingUp },
    { id: 'playlists' as ViewType, label: 'Playlists', icon: Disc },
    { id: 'news' as ViewType, label: 'Notícias', icon: FileText },
    { id: 'admin' as ViewType, label: 'Backoffice', icon: ShieldCheck },
];

export const Header: React.FC<HeaderProps> = ({ setView, currentView, setShowLogin }) => (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 transition-all duration-300">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-8">

            {/* Logo */}
            <div
                className="flex items-center gap-2 cursor-pointer group select-none"
                onClick={() => setView('home')}
            >
                <div className="h-9 w-9 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-300 ease-out rotate-3 group-hover:rotate-12">
                    <Music2 size={20} fill="currentColor" />
                </div>
                <span className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">
                    Fly Music
                </span>
            </div>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1 rounded-full overflow-x-auto border border-slate-200/50">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setView(item.id)}
                        className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 whitespace-nowrap relative ${currentView === item.id
                                ? 'bg-white text-slate-900 shadow-md shadow-slate-200/50'
                                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
                            }`}
                    >
                        <item.icon
                            size={16}
                            className={`transition-transform duration-300 ${currentView === item.id ? 'scale-110 text-indigo-600' : ''
                                }`}
                        />
                        {item.label}
                    </button>
                ))}
            </nav>

            {/* Search & Actions */}
            <div className="flex items-center gap-4">
                <div className="hidden lg:flex items-center gap-3 bg-slate-100/50 px-4 py-2.5 rounded-full w-64 focus-within:ring-2 ring-indigo-100 focus-within:w-72 focus-within:bg-white transition-all duration-300 border border-transparent focus-within:border-indigo-100 group">
                    <Search size={18} className="text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Buscar artistas, músicas..."
                        className="bg-transparent border-none outline-none text-sm w-full text-slate-900 placeholder:text-slate-500"
                    />
                </div>

                <div className="h-6 w-px bg-slate-200 hidden md:block" />

                <button className="text-slate-500 hover:text-slate-900 relative p-2 rounded-full hover:bg-slate-100 transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border border-white animate-pulse"></span>
                </button>

                <Button variant="primary" size="sm" onClick={() => setShowLogin(true)}>
                    Entrar
                </Button>
            </div>
        </div>
    </header>
);
