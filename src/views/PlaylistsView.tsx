'use client';

import React from 'react';
import { Play } from 'lucide-react';
import { SectionHeader } from '@/components/ui';
import { PLAYLISTS, PLAYLIST_CATEGORIES } from '@/data/mockData';

export const PlaylistsView: React.FC = () => {
    const allPlaylists = [...PLAYLISTS, ...PLAYLISTS]; // Duplicar para melhor visualização

    return (
        <div className="space-y-8 pb-24">
            <SectionHeader
                title="Explorar Playlists"
                subtitle="Encontre a trilha sonora perfeita para seu momento"
            />

            {/* Categories */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide animate-in fade-in slide-in-from-right duration-500">
                {PLAYLIST_CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        className="px-5 py-2 rounded-full border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-600 whitespace-nowrap transition-all font-medium text-sm hover:scale-105 active:scale-95"
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                {allPlaylists.map((p, i) => (
                    <div
                        key={`${p.id}-${i}`}
                        className="group cursor-pointer p-4 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-slate-100 hover:-translate-y-2"
                    >
                        <div className={`aspect-square rounded-xl bg-gradient-to-br ${p.color} shadow mb-4 relative overflow-hidden`}>
                            <img
                                src={`https://picsum.photos/seed/${i}/400/400`}
                                className="w-full h-full object-cover opacity-50 mix-blend-overlay transition-transform duration-700 group-hover:scale-110"
                                alt={p.title}
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-sm">
                                <Play
                                    size={40}
                                    className="text-white drop-shadow-lg transform scale-50 group-hover:scale-100 transition-transform duration-300"
                                    fill="currentColor"
                                />
                            </div>
                        </div>
                        <h3 className="font-bold text-slate-900 truncate text-lg group-hover:text-indigo-600 transition-colors">
                            {p.title} {i > 7 ? 'Vol. 2' : ''}
                        </h3>
                        <p className="text-sm text-slate-500 line-clamp-2 mt-1">{p.subtitle}</p>
                        <p className="text-xs text-slate-400 mt-2 font-semibold uppercase tracking-wider">
                            {p.count}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
