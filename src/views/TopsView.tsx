'use client';

import React, { useState } from 'react';
import { Play, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { Card } from '@/components/ui';
import { SONGS } from '@/data/mockData';

export const TopsView: React.FC = () => {
    const [activeTab, setActiveTab] = useState('brasil');

    const allSongs = [...SONGS, ...SONGS]; // Duplicar para melhor visualização

    return (
        <div className="space-y-8 pb-24">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 animate-in slide-in-from-bottom-4 duration-500">
                <div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-2">Tops & Rankings</h1>
                    <p className="text-slate-500">As músicas que estão dominando as paradas.</p>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                    <button
                        onClick={() => setActiveTab('brasil')}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${activeTab === 'brasil'
                                ? 'bg-white shadow text-slate-900 scale-105'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Top 50 Brasil
                    </button>
                    <button
                        onClick={() => setActiveTab('global')}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${activeTab === 'global'
                                ? 'bg-white shadow text-slate-900 scale-105'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Viral Global
                    </button>
                    <button
                        onClick={() => setActiveTab('novidades')}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${activeTab === 'novidades'
                                ? 'bg-white shadow text-slate-900 scale-105'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Novidades
                    </button>
                </div>
            </div>

            <Card className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                <div className="px-6 py-4 border-b border-slate-100 grid grid-cols-12 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <div className="col-span-1 text-center">#</div>
                    <div className="col-span-6 md:col-span-5">Música</div>
                    <div className="col-span-3 hidden md:block">Album</div>
                    <div className="col-span-2 text-right">Plays</div>
                    <div className="col-span-3 md:col-span-1 text-right">Duração</div>
                </div>
                <div className="divide-y divide-slate-100">
                    {allSongs.map((song, i) => (
                        <div
                            key={`${song.id}-${i}`}
                            className="grid grid-cols-12 items-center px-6 py-4 hover:bg-slate-50 transition-colors group cursor-pointer"
                        >
                            <div className="col-span-1 flex flex-col items-center justify-center">
                                <span className="font-bold text-slate-700 text-lg group-hover:hidden transition-all">
                                    {i + 1}
                                </span>
                                <button className="hidden group-hover:block text-indigo-600 animate-in zoom-in duration-200">
                                    <Play size={20} fill="currentColor" />
                                </button>
                                <div className="mt-1">
                                    {song.trend === 'up' && <ArrowUp size={12} className="text-green-500" />}
                                    {song.trend === 'down' && <ArrowDown size={12} className="text-red-500" />}
                                    {song.trend === 'same' && <Minus size={12} className="text-slate-300" />}
                                </div>
                            </div>
                            <div className="col-span-6 md:col-span-5 flex items-center gap-4">
                                <img
                                    src={song.cover}
                                    alt=""
                                    className="h-12 w-12 rounded-lg object-cover shadow-sm group-hover:scale-110 transition-transform duration-300"
                                />
                                <div>
                                    <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                        {song.title}
                                    </h4>
                                    <p className="text-xs text-slate-500">{song.artist}</p>
                                </div>
                            </div>
                            <div className="col-span-3 hidden md:block text-sm text-slate-500">
                                Fly Originals Vol. {i + 1}
                            </div>
                            <div className="col-span-2 text-right text-sm font-medium text-slate-600">
                                {song.plays}
                            </div>
                            <div className="col-span-3 md:col-span-1 text-right text-sm text-slate-400">
                                {song.time}
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};
