// Types for Fly Music Application

export interface Song {
  id: number;
  title: string;
  artist: string;
  plays: string;
  time: string;
  cover: string;
  trend: 'up' | 'down' | 'same';
}

export interface Playlist {
  id: number;
  title: string;
  subtitle: string;
  count: string;
  color: string;
}

export interface Genre {
  name: string;
  color: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  category: string;
  readTime: string;
  image: string;
}

export type ViewType = 'home' | 'tops' | 'playlists' | 'news' | 'admin';

export interface ButtonVariant {
  primary: string;
  secondary: string;
  ghost: string;
  accent: string;
  danger: string;
}

export interface ButtonSize {
  sm: string;
  md: string;
  lg: string;
}
