'use client';

import React from 'react';
import {
    Play, Pause, SkipForward, SkipBack,
    Heart, ListMusic, Share2, Minimize2, ArrowUp
} from 'lucide-react';
import { COVERS } from '@/data/mockData';

interface FloatingPlayerProps {
    isPlaying: boolean;
    setIsPlaying: (playing: boolean) => void;
    isExpanded: boolean;
    setIsExpanded: (expanded: boolean) => void;
}

export const FloatingPlayer: React.FC<FloatingPlayerProps> = ({
    isPlaying,
    setIsPlaying,
    isExpanded,
    setIsExpanded
}) => {
    return (
        <>
            {/* Backdrop for expanded player */}
            <div
                className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${isExpanded ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
                    }`}
                onClick={() => setIsExpanded(false)}
            />

            {/* Player */}
            <div className={`fixed bg-white/95 backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] z-50 ${isExpanded
                    ? 'bottom-6 right-6 w-[90vw] md:w-[400px] h-auto rounded-3xl shadow-2xl border border-slate-100 transform translate-y-0'
                    : 'bottom-0 left-0 right-0 h-24 border-t border-slate-200/50 shadow-[0_-4px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_-8px_30px_rgba(0,0,0,0.06)]'
                }`}>

                {/* Collapse Button */}
                <button
                    onClick={() => setIsExpanded(false)}
                    className={`absolute top-6 right-6 p-2 text-slate-400 hover:bg-slate-100 rounded-full z-10 transition-all duration-300 ${isExpanded ? 'opacity-100 rotate-0' : 'opacity-0 rotate-90 pointer-events-none'
                        }`}
                >
                    <Minimize2 size={20} />
                </button>

                {/* Player Content */}
                <div className={`flex items-center justify-between px-6 h-full transition-all duration-500 ${isExpanded ? 'flex-col justify-center gap-6 py-8 w-full' : 'w-full max-w-[1600px] mx-auto'
                    }`}>

                    {/* Info & Cover */}
                    <div className={`flex items-center gap-4 transition-all duration-500 ${isExpanded ? 'flex-col text-center w-full' : 'w-1/3'
                        }`}>
                        <div
                            className={`${isExpanded
                                    ? 'h-64 w-64 rounded-3xl shadow-2xl mb-4 rotate-0 scale-100'
                                    : 'h-14 w-14 rounded-xl shadow-sm rotate-0 scale-100 hover:scale-105'
                                } overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] relative group cursor-pointer`}
                            onClick={() => !isExpanded && setIsExpanded(true)}
                        >
                            <img
                                src={COVERS[1]}
                                className={`w-full h-full object-cover transition-transform duration-1000 ${isPlaying ? 'scale-110' : 'scale-100'
                                    }`}
                                alt="Album Cover"
                            />
                            {!isExpanded && (
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                                    <ArrowUp className="text-white" size={20} />
                                </div>
                            )}
                        </div>
                        <div className="w-full">
                            <h4 className={`font-bold text-slate-900 truncate transition-all duration-500 ${isExpanded ? 'text-2xl px-4 mb-1' : 'text-sm'
                                }`}>
                                Verão no Ar
                            </h4>
                            <p className={`text-slate-500 transition-all duration-500 ${isExpanded ? 'text-base font-medium' : 'text-xs'
                                }`}>
                                Luiza Sol
                            </p>
                        </div>
                        {!isExpanded && (
                            <button className="text-slate-400 hover:text-red-500 hover:scale-110 transition-all ml-2 p-2 rounded-full hover:bg-red-50">
                                <Heart size={18} />
                            </button>
                        )}
                    </div>

                    {/* Progress Bar (Expanded) */}
                    {isExpanded && (
                        <div className="w-full px-4 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
                            <div className="flex items-center gap-3 text-xs text-slate-500 font-medium font-mono w-full">
                                <span>1:24</span>
                                <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden cursor-pointer group">
                                    <div className="w-1/3 h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full group-hover:bg-indigo-600 relative">
                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 bg-white border border-indigo-600 rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity transform scale-125" />
                                    </div>
                                </div>
                                <span>3:12</span>
                            </div>
                        </div>
                    )}

                    {/* Controls */}
                    <div className={`flex flex-col items-center transition-all duration-500 ${isExpanded ? 'w-full gap-6' : 'w-1/3'
                        }`}>
                        <div className="flex items-center gap-6">
                            <button className="text-slate-400 hover:text-indigo-600 transition-all hover:scale-110 active:scale-95">
                                <SkipBack size={isExpanded ? 32 : 24} fill="currentColor" />
                            </button>
                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className={`rounded-full bg-slate-900 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all hover:shadow-xl shadow-slate-900/20 ${isExpanded ? 'h-20 w-20' : 'h-10 w-10'
                                    }`}
                            >
                                {isPlaying
                                    ? <Pause size={isExpanded ? 32 : 20} fill="currentColor" />
                                    : <Play size={isExpanded ? 32 : 20} fill="currentColor" className="ml-1" />
                                }
                            </button>
                            <button className="text-slate-400 hover:text-indigo-600 transition-all hover:scale-110 active:scale-95">
                                <SkipForward size={isExpanded ? 32 : 24} fill="currentColor" />
                            </button>
                        </div>

                        {/* Progress Bar (Collapsed) */}
                        {!isExpanded && (
                            <div className="flex items-center gap-3 text-xs text-slate-500 font-medium font-mono w-full max-w-md mt-2">
                                <span>1:24</span>
                                <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden cursor-pointer group">
                                    <div className="w-1/3 h-full bg-indigo-500 rounded-full group-hover:bg-indigo-600 relative transition-all" />
                                </div>
                                <span>3:12</span>
                            </div>
                        )}
                    </div>

                    {/* Volume/Options */}
                    <div className={`transition-all duration-500 ${isExpanded
                            ? 'flex justify-between w-full px-8 mt-2'
                            : 'w-1/3 flex justify-end gap-4 items-center'
                        }`}>
                        {isExpanded && (
                            <button className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-all hover:scale-110">
                                <Heart size={24} />
                            </button>
                        )}
                        <button className="text-slate-400 hover:text-slate-900 hover:bg-slate-100 p-2 rounded-full transition-all hover:scale-110">
                            <ListMusic size={isExpanded ? 24 : 20} />
                        </button>
                        {!isExpanded && <div className="h-4 w-px bg-slate-200" />}
                        <button className="text-slate-400 hover:text-slate-900 hover:bg-slate-100 p-2 rounded-full transition-all hover:scale-110">
                            <Share2 size={isExpanded ? 24 : 18} />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};
