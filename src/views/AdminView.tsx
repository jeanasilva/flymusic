'use client';

import React from 'react';
import {
    ShieldCheck, Plus, Layout, Music2,
    Play, CheckCircle, X, Edit3, Zap
} from 'lucide-react';
import { Button, Card } from '@/components/ui';

export const AdminView: React.FC = () => (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Backoffice Editorial</h1>
                <p className="text-slate-500">Gestão de conteúdo e moderação</p>
            </div>
            <div className="flex gap-3">
                <Button variant="secondary" icon={Layout}>Gerenciar Home</Button>
                <Button variant="primary" icon={Plus}>Nova Notícia</Button>
            </div>
        </div>

        {/* Pending Approvals */}
        <Card>
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <ShieldCheck className="text-indigo-600" size={20} />
                    Músicas Pendentes (3)
                </h3>
                <span className="text-xs font-semibold text-slate-500 bg-white px-2 py-1 border rounded shadow-sm">
                    Fila prioritária
                </span>
            </div>
            <div className="divide-y divide-slate-100">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 bg-slate-200 rounded-lg flex items-center justify-center text-slate-400">
                                <Music2 size={20} />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900 text-sm">Demo Track #{i}</p>
                                <p className="text-xs text-slate-500">Artista Independente • Enviado há 2h</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-8">
                            <div className="text-right hidden md:block">
                                <p className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                                    Metadados Incompletos
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
                                    <Play size={18} />
                                </button>
                                <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors">
                                    <CheckCircle size={18} />
                                </button>
                                <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors">
                                    <X size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="p-4 bg-slate-50 text-center">
                <button className="text-sm font-semibold text-indigo-600 hover:underline">
                    Ver todo o histórico
                </button>
            </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Destaques da Home</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50 hover:border-indigo-200 transition-colors cursor-pointer">
                        <div className="h-10 w-16 bg-slate-300 rounded" />
                        <div className="flex-1">
                            <p className="text-sm font-bold text-slate-900">Banner Hero: Fly Sessions</p>
                            <p className="text-xs text-green-600 flex items-center gap-1">
                                <Zap size={10} /> Ativo
                            </p>
                        </div>
                        <Button variant="ghost" size="sm" icon={Edit3}></Button>
                    </div>
                    <div className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl bg-slate-50 hover:border-indigo-200 transition-colors cursor-pointer">
                        <div className="h-10 w-16 bg-slate-300 rounded" />
                        <div className="flex-1">
                            <p className="text-sm font-bold text-slate-900">Playlist Spotlight: MPB</p>
                            <p className="text-xs text-slate-500">Agendado: Amanhã 09:00</p>
                        </div>
                        <Button variant="ghost" size="sm" icon={Edit3}></Button>
                    </div>
                </div>
            </Card>

            <Card className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Métricas Rápidas</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-500">Novos Usuários (Hoje)</span>
                        <span className="font-bold text-slate-900">+1,240</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-indigo-500 h-full w-3/4 animate-pulse" />
                    </div>

                    <div className="flex justify-between items-center pt-2">
                        <span className="text-sm text-slate-500">Plays em Lançamentos</span>
                        <span className="font-bold text-slate-900">854k</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full w-1/2 animate-pulse" />
                    </div>
                </div>
            </Card>
        </div>
    </div>
);
