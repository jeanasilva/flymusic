'use client';

import React from 'react';
import { X, Music2 } from 'lucide-react';
import { Button } from '@/components/ui';

interface LoginModalProps {
    onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ onClose }) => (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in zoom-in-95 duration-300">
        <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl relative animate-in slide-in-from-bottom-8 duration-500">
            <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors"
            >
                <X size={20} />
            </button>

            <div className="text-center mb-8">
                <div className="h-12 w-12 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-xl mx-auto mb-4 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                    <Music2 size={24} fill="currentColor" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Bem-vindo(a)</h2>
                <p className="text-slate-500">Entre para curtir seu Fly Music.</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="group">
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1 ml-1 group-focus-within:text-indigo-600 transition-colors">
                        Email
                    </label>
                    <input
                        type="email"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:ring-2 ring-indigo-500 outline-none transition-all group-hover:border-slate-300"
                        placeholder="voce@email.com"
                    />
                </div>
                <div className="group">
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1 ml-1 group-focus-within:text-indigo-600 transition-colors">
                        Senha
                    </label>
                    <input
                        type="password"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:ring-2 ring-indigo-500 outline-none transition-all group-hover:border-slate-300"
                        placeholder="••••••••"
                    />
                </div>
                <Button
                    variant="primary"
                    type="submit"
                    className="w-full py-3 text-base shadow-lg shadow-indigo-500/20 !bg-indigo-600 hover:!bg-indigo-700 hover:scale-[1.02]"
                >
                    Continuar
                </Button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-500">
                Não tem conta?{' '}
                <a href="#" className="text-indigo-600 font-bold hover:underline">
                    Cadastre-se grátis
                </a>
            </div>
        </div>
    </div>
);
