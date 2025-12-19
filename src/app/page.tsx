'use client';

import React, { useState, useEffect } from 'react';
import { Layout } from 'lucide-react';
import { Header, SplashScreen, LoginModal } from '@/components/layout';
import { FloatingPlayer } from '@/components/player';
import { Button } from '@/components/ui';
import {
  HomeView,
  TopsView,
  PlaylistsView,
  NewsView,
  AdminView
} from '@/views';
import { ViewType } from '@/types';

export default function FlyMusicApp() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [isLoading, setIsLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Fecha o splash screen após o progresso chegar em 100%
  const handleFinishLoading = () => setIsLoading(false);

  // Handler para mudança de view com scroll suave para o topo
  const handleViewChange = (view: ViewType) => {
    if (view === currentView) return;
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Splash Screen - Gerencia seu próprio estado interno de progresso */}
      {isLoading && <SplashScreen finishLoading={handleFinishLoading} />}

      {/* Main App Container */}
      <div className={`min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 transition-opacity duration-700 ${isLoading ? 'opacity-0' : 'opacity-100'
        }`}>

        {/* Top Navigation (Fixed) */}
        <Header
          setView={handleViewChange}
          currentView={currentView}
          setShowLogin={setShowLogin}
        />

        {/* Main Content Area */}
        <main className="max-w-[1600px] mx-auto px-4 md:px-8 py-8 min-h-[calc(100vh-160px)]">
          {/* A chave (key) força a re-animação da view ao trocar */}
          <div key={currentView} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {currentView === 'home' && <HomeView />}
            {currentView === 'tops' && <TopsView />}
            {currentView === 'playlists' && <PlaylistsView />}
            {currentView === 'news' && <NewsView />}
            {currentView === 'admin' && <AdminView />}

            {/* Renderização condicional para páginas não implementadas (fallback) */}
            {!['home', 'tops', 'playlists', 'news', 'admin'].includes(currentView) && (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400 animate-in fade-in zoom-in">
                <Layout size={64} className="mb-4 opacity-20" />
                <h2 className="text-2xl font-bold text-slate-900">Página em Construção</h2>
                <p>O mockup foca nas telas principais selecionadas no menu.</p>
                <Button
                  variant="secondary"
                  className="mt-6"
                  onClick={() => handleViewChange('home')}
                >
                  Voltar ao Início
                </Button>
              </div>
            )}
          </div>
        </main>

        {/* Player Flutuante (Semi-fixo/Fixado) */}
        {!isLoading && (
          <FloatingPlayer
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            isExpanded={isExpanded}
            setIsExpanded={setIsExpanded}
          />
        )}

        {/* Modais do Sistema */}
        {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      </div>
    </>
  );
}
