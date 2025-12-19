'use client';

import React from 'react';
import {
    Play, Heart, MoreHorizontal, Plus,
    Music2, Headphones, Clock, Globe, Share2
} from 'lucide-react';
import { Button, Badge, SectionHeader } from '@/components/ui';
import { SONGS, PLAYLISTS } from '@/data/mockData';

export const HomeView: React.FC = () => (
    <div className="space-y-12 pb-24">

        {/* Hero Carousel */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-[450px] animate-in fade-in zoom-in-95 duration-700 delay-100">
            {/* Main Banner */}
            <div className="lg:col-span-2 relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer transform transition-all duration-500 hover:shadow-indigo-500/20 min-h-[350px] lg:min-h-0">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2000&auto=format&fit=crop')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />

                <div className="absolute bottom-0 left-0 p-10 w-full transform transition-transform duration-500 group-hover:translate-y-[-5px]">
                    <div className="flex gap-2 mb-4 animate-in slide-in-from-left-4 duration-700 delay-300 fill-mode-backwards">
                        <Badge color="bg-indigo-500 text-white border-none shadow-lg shadow-indigo-500/30">
                            Lançamento
                        </Badge>
                        <Badge color="bg-white/20 text-white backdrop-blur-md border-white/20">
                            Pop
                        </Badge>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight animate-in slide-in-from-bottom-4 duration-700 delay-500 fill-mode-backwards">
                        Fly Sessions: <br />Acústico de Verão
                    </h1>
                    <p className="text-slate-200 text-lg mb-8 max-w-lg animate-in fade-in duration-700 delay-700 fill-mode-backwards">
                        Sessões exclusivas gravadas no Rio de Janeiro com os maiores nomes da MPB atual.
                    </p>
                    <div className="flex gap-4 flex-wrap animate-in fade-in duration-700 delay-1000 fill-mode-backwards">
                        <Button
                            variant="primary"
                            size="lg"
                            icon={Play}
                            className="!bg-white !text-slate-900 !shadow-white/20 hover:!bg-slate-100"
                        >
                            Ouvir Agora
                        </Button>
                        <Button
                            variant="secondary"
                            size="lg"
                            icon={Plus}
                            className="!bg-white/10 !text-white !border-white/20 hover:!bg-white/20 backdrop-blur-sm"
                        >
                            Minha Lista
                        </Button>
                    </div>
                </div>
            </div>

            {/* Side Highlights */}
            <div className="flex flex-col gap-6">
                <div className="flex-1 bg-gradient-to-br from-indigo-50 to-white rounded-3xl p-6 border border-indigo-100 shadow-sm relative overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-right-8 duration-700 delay-300 min-h-[180px]">
                    <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1">
                        <p className="text-indigo-600 font-bold text-sm uppercase mb-1">Playlist do Dia</p>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Energia Matinal</h3>
                        <p className="text-slate-600 text-sm mb-4">Comece o dia com o pé direito.</p>
                        <Button
                            variant="secondary"
                            size="sm"
                            icon={Play}
                            className="group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600"
                        >
                            Tocar
                        </Button>
                    </div>
                    <div className="absolute -right-4 -bottom-4 h-32 w-32 bg-indigo-200 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                    <Music2 className="absolute right-4 bottom-4 text-indigo-200 rotate-12 transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-110" size={80} />
                </div>

                <div className="flex-1 bg-gradient-to-br from-orange-50 to-white rounded-3xl p-6 border border-orange-100 shadow-sm relative overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-right-8 duration-700 delay-500 min-h-[180px]">
                    <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-1">
                        <p className="text-orange-600 font-bold text-sm uppercase mb-1">Recomendado</p>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Acústico Brasil</h3>
                        <p className="text-slate-600 text-sm mb-4">A suavidade da MPB moderna.</p>
                        <Button
                            variant="secondary"
                            size="sm"
                            icon={Heart}
                            className="group-hover:text-red-500 group-hover:border-red-200"
                        >
                            Salvar
                        </Button>
                    </div>
                    <div className="absolute -right-4 -bottom-4 h-32 w-32 bg-orange-200 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                    <Headphones className="absolute right-4 bottom-4 text-orange-200 -rotate-12 transition-transform duration-500 group-hover:rotate-[-20deg] group-hover:scale-110" size={80} />
                </div>
            </div>
        </section>

        {/* Section: Fly Sessions (Video) */}
        <section className="bg-slate-900 rounded-3xl p-8 overflow-hidden relative shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 blur-[120px] opacity-30 rounded-full pointer-events-none animate-pulse"></div>
            <SectionHeader
                title={<span className="text-white">Fly Sessions: Ao Vivo</span>}
                subtitle="Performances exclusivas para você"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-video bg-black relative group transform transition-transform duration-500 hover:scale-[1.02]">
                    <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/jfKfPfyJRdk?controls=0"
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
                <div className="text-white space-y-6">
                    <Badge color="bg-indigo-500 text-white border-none animate-pulse">Estreia</Badge>
                    <h3 className="text-4xl font-bold leading-tight">Lofi Girl - Rádio 24h</h3>
                    <p className="text-slate-400 text-lg">
                        Relaxe e estude com a curadoria exclusiva da Fly Music em parceria com Lofi Girl. Batidas para concentrar e relaxar.
                    </p>
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3 text-slate-300">
                            <Clock size={18} className="text-indigo-400" />
                            <span>Ao vivo agora</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-300">
                            <Globe size={18} className="text-indigo-400" />
                            <span>Transmissão Global</span>
                        </div>
                    </div>
                    <Button
                        variant="primary"
                        icon={Share2}
                        className="hover:bg-indigo-500 hover:scale-105"
                    >
                        Compartilhar Sessão
                    </Button>
                </div>
            </div>
        </section>

        {/* Section: Trending Songs */}
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <SectionHeader
                title="Mais Tocadas da Semana"
                subtitle="O que o Brasil está ouvindo agora"
                action="Ver Top 50"
            />
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                {SONGS.slice(0, 5).map((song, i) => (
                    <div
                        key={song.id}
                        className="flex items-center p-4 hover:bg-slate-50/80 transition-all duration-200 border-b border-slate-100 last:border-0 group cursor-pointer relative"
                    >
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="w-8 text-center font-bold text-slate-400 group-hover:text-indigo-600 text-lg transition-colors">
                            {i + 1}
                        </span>
                        <div className="relative h-12 w-12 ml-4 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                            <img
                                src={song.cover}
                                alt={song.title}
                                className="h-full w-full rounded-lg object-cover shadow-sm"
                            />
                            <div className="absolute inset-0 bg-black/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Play size={16} className="text-white fill-white" />
                            </div>
                        </div>
                        <div className="ml-4 flex-1">
                            <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                {song.title}
                            </h4>
                            <p className="text-sm text-slate-500">{song.artist}</p>
                        </div>
                        <div className="hidden md:block text-sm text-slate-500 mr-8">{song.plays} plays</div>
                        <div className="hidden md:block text-sm text-slate-400 mr-4">{song.time}</div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-300">
                            <button className="p-2 rounded-full hover:bg-slate-200 text-slate-500 hover:text-red-500 transition-colors">
                                <Heart size={18} />
                            </button>
                            <button className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors">
                                <MoreHorizontal size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Section: Featured Playlists */}
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
            <SectionHeader
                title="Playlists em Alta"
                subtitle="Curadoria feita por especialistas"
            />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {PLAYLISTS.slice(0, 6).map((playlist) => (
                    <div key={playlist.id} className="group cursor-pointer">
                        <div className={`aspect-square rounded-2xl bg-gradient-to-br ${playlist.color} shadow-md mb-3 relative overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2`}>
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 backdrop-blur-[2px]">
                                <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-lg text-slate-900 transform scale-50 group-hover:scale-100 transition-transform duration-300">
                                    <Play size={20} fill="currentColor" className="ml-1" />
                                </div>
                            </div>
                            <span className="absolute bottom-3 left-3 text-[10px] font-bold text-white/90 bg-black/20 px-2 py-1 rounded-md backdrop-blur-md border border-white/10">
                                Fly Original
                            </span>
                        </div>
                        <h3 className="font-bold text-slate-900 truncate transition-colors group-hover:text-indigo-600">
                            {playlist.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-1">{playlist.subtitle}</p>
                    </div>
                ))}
            </div>
        </section>

    </div>
);
