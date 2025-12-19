'use client';

import React from 'react';
import { ChevronRight, Calendar, Clock, TrendingUp } from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { NEWS, TRENDING_TOPICS } from '@/data/mockData';

export const NewsView: React.FC = () => (
    <div className="space-y-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-8 animate-in fade-in slide-in-from-left duration-700">
                <h1 className="text-4xl font-bold text-slate-900">Últimas Notícias</h1>

                {/* Featured Article */}
                <div className="relative h-96 rounded-3xl overflow-hidden group cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500">
                    <img
                        src={NEWS[0].image}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 p-8 text-white transform transition-transform duration-500 group-hover:translate-y-[-5px]">
                        <Badge color="bg-indigo-600 text-white border-none mb-3 shadow-lg">
                            Destaque do Editor
                        </Badge>
                        <h2 className="text-3xl font-bold mb-2 leading-tight max-w-2xl group-hover:text-indigo-200 transition-colors">
                            {NEWS[0].title}
                        </h2>
                        <div className="flex items-center gap-4 text-sm text-slate-300">
                            <span className="flex items-center gap-1">
                                <Calendar size={14} /> 15 Dez 2025
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                                <Clock size={14} /> {NEWS[0].readTime}
                            </span>
                        </div>
                    </div>
                </div>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {NEWS.slice(1).map(news => (
                        <Card key={news.id} className="group flex flex-col h-full hover:border-indigo-100">
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={news.image}
                                    alt=""
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4">
                                    <Badge color="bg-white/90 backdrop-blur text-slate-900 shadow-sm">
                                        {news.category}
                                    </Badge>
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                                    {news.title}
                                </h3>
                                <p className="text-slate-500 text-sm mb-4 flex-1">
                                    Uma análise profunda sobre as tendências que estão moldando o futuro da música digital.
                                </p>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                                    <span className="text-xs text-slate-400 font-medium">Por Equipe Fly</span>
                                    <button className="text-indigo-600 text-sm font-bold hover:underline flex items-center gap-1">
                                        Ler mais <ChevronRight size={14} />
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8 animate-in fade-in slide-in-from-right duration-700 delay-200">
                <Card className="p-6 bg-slate-900 text-white border-slate-800 hover:shadow-2xl hover:shadow-indigo-500/10">
                    <h3 className="text-xl font-bold mb-4">Newsletter</h3>
                    <p className="text-slate-400 text-sm mb-4">
                        Receba as novidades mais quentes do mundo da música direto no seu email.
                    </p>
                    <input
                        type="email"
                        placeholder="Seu melhor email"
                        className="w-full bg-slate-800 border-none rounded-lg p-3 text-sm text-white mb-3 focus:ring-2 ring-indigo-500 transition-all"
                    />
                    <Button variant="primary" className="w-full hover:bg-indigo-500">
                        Inscrever-se
                    </Button>
                </Card>

                <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-4">Trending Topics</h3>
                    <div className="space-y-3">
                        {TRENDING_TOPICS.map(tag => (
                            <div
                                key={tag}
                                className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl hover:border-indigo-200 hover:bg-indigo-50/50 cursor-pointer group transition-all duration-300"
                            >
                                <span className="text-slate-600 font-medium group-hover:text-indigo-600">
                                    {tag}
                                </span>
                                <TrendingUp
                                    size={16}
                                    className="text-slate-300 group-hover:text-indigo-500 transition-colors"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 border border-indigo-100 shadow-sm">
                    <h3 className="font-bold text-indigo-900 mb-2">Envie sua pauta</h3>
                    <p className="text-indigo-700 text-sm mb-4">
                        É artista ou assessor? Mande seu release para nossa redação.
                    </p>
                    <Button
                        variant="secondary"
                        size="sm"
                        className="w-full !bg-white !text-indigo-600 border-indigo-200 hover:border-indigo-400 hover:shadow-md"
                    >
                        Entrar em contato
                    </Button>
                </div>
            </div>
        </div>
    </div>
);
