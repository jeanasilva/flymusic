import { Song, Playlist, Genre, NewsArticle } from '@/types';

// Cover images from Unsplash
export const COVERS: Record<number, string> = {
    1: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&h=400&fit=crop",
    2: "https://images.unsplash.com/photo-1459749411177-287ce3274392?w=400&h=400&fit=crop",
    3: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop",
    4: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?w=400&h=400&fit=crop",
    5: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
    6: "https://images.unsplash.com/photo-1510915361409-22db614be503?w=400&h=400&fit=crop",
    7: "https://images.unsplash.com/photo-1501612780327-45045538702b?w=400&h=400&fit=crop",
    8: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop",
};

export const GENRES: Genre[] = [
    { name: "Pop", color: "bg-pink-100 text-pink-700 border-pink-200" },
    { name: "Sertanejo", color: "bg-orange-100 text-orange-700 border-orange-200" },
    { name: "Funk", color: "bg-purple-100 text-purple-700 border-purple-200" },
    { name: "MPB", color: "bg-yellow-100 text-yellow-700 border-yellow-200" },
    { name: "Rock", color: "bg-slate-200 text-slate-700 border-slate-300" },
    { name: "Indie", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { name: "Hip-Hop", color: "bg-blue-100 text-blue-700 border-blue-200" },
    { name: "Eletrônica", color: "bg-cyan-100 text-cyan-700 border-cyan-200" }
];

export const SONGS: Song[] = [
    { id: 1, title: "Verão no Ar", artist: "Luiza Sol", plays: "2.4M", time: "3:12", cover: COVERS[1], trend: "up" },
    { id: 2, title: "Pixel Heart", artist: "Neon Boy", plays: "1.1M", time: "2:54", cover: COVERS[2], trend: "down" },
    { id: 3, title: "Violão e Mar", artist: "Caio Viana", plays: "5.6M", time: "3:40", cover: COVERS[3], trend: "same" },
    { id: 4, title: "Noite Clara", artist: "Banda Lunar", plays: "900k", time: "4:05", cover: COVERS[4], trend: "up" },
    { id: 5, title: "Batida Forte", artist: "MC Treme", plays: "3.2M", time: "2:30", cover: COVERS[5], trend: "up" },
    { id: 6, title: "Jazz Café", artist: "Instrumental Trio", plays: "400k", time: "3:15", cover: COVERS[6], trend: "same" },
    { id: 7, title: "Sintetizador", artist: "Future Sounds", plays: "1.8M", time: "3:50", cover: COVERS[7], trend: "down" },
    { id: 8, title: "Raízes", artist: "Flora", plays: "750k", time: "3:22", cover: COVERS[8], trend: "up" },
];

export const PLAYLISTS: Playlist[] = [
    { id: 1, title: "Top 50 Brasil", subtitle: "As mais tocadas agora", count: "50 músicas", color: "from-green-400 to-emerald-600" },
    { id: 2, title: "Vibe de Sexta", subtitle: "Para animar o fds", count: "80 músicas", color: "from-purple-500 to-indigo-600" },
    { id: 3, title: "Foco & Trabalho", subtitle: "Beats para concentrar", count: "45 músicas", color: "from-slate-400 to-slate-600" },
    { id: 4, title: "Café da Manhã", subtitle: "Acústico e leve", count: "30 músicas", color: "from-orange-300 to-amber-500" },
    { id: 5, title: "Treino Pesado", subtitle: "Energia máxima", count: "60 músicas", color: "from-red-500 to-orange-600" },
    { id: 6, title: "Lançamentos", subtitle: "Fresquinho do forno", count: "25 músicas", color: "from-blue-400 to-cyan-500" },
    { id: 7, title: "Estrada Real", subtitle: "Sertanejo raiz", count: "40 músicas", color: "from-yellow-400 to-orange-500" },
    { id: 8, title: "Sad Songs", subtitle: "Para chorar no banho", count: "20 músicas", color: "from-blue-800 to-indigo-900" },
];

export const NEWS: NewsArticle[] = [
    { id: 1, title: "O retorno dos festivais independentes no Brasil em 2025", category: "Indústria", readTime: "5 min", image: "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?w=800&fit=crop" },
    { id: 2, title: "Entrevista exclusiva: Luiza Sol fala sobre novo álbum", category: "Destaque", readTime: "8 min", image: "https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=800&fit=crop" },
    { id: 3, title: "5 Artistas de Jazz para conhecer em 2025", category: "Curadoria", readTime: "4 min", image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&fit=crop" },
    { id: 4, title: "Como o Lo-Fi dominou as playlists de estudo", category: "Tendência", readTime: "6 min", image: "https://images.unsplash.com/photo-1516057747705-0609719c2dc6?w=800&fit=crop" },
    { id: 5, title: "A revolução do áudio espacial nos streamings", category: "Tech", readTime: "3 min", image: "https://images.unsplash.com/photo-1558529329-a1d2e9e30a84?w=800&fit=crop" },
];

export const PLAYLIST_CATEGORIES = [
    "Para Focar", "Treino", "Festa", "Relax", "Viagem", "Romântico", "Anos 90", "Indie"
];

export const TRENDING_TOPICS = [
    "#Lollapalooza2025", "#NovoAlbumAnitta", "#RockInRio", "#GrammyAwards", "#SpotifyWrapped"
];
