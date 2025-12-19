'use client';

import React, { useState, useEffect } from 'react';
import { Music2 } from 'lucide-react';

interface SplashScreenProps {
    finishLoading: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ finishLoading }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(finishLoading, 400);
                    return 100;
                }
                return prev + 2;
            });
        }, 30);
        return () => clearInterval(interval);
    }, [finishLoading]);

    return (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center">
            <div className="relative mb-8 animate-bounce">
                <div className="h-24 w-24 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-indigo-500/30 rotate-3">
                    <Music2 size={48} fill="currentColor" />
                </div>
                <div className="absolute inset-0 bg-indigo-500 rounded-3xl blur-2xl opacity-40 animate-pulse"></div>
            </div>

            <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Fly Music</h1>
            <p className="text-slate-400 text-sm mb-8 font-medium">Sua música, em qualquer lugar.</p>

            <div className="w-64 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-75 ease-out rounded-full"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
};
