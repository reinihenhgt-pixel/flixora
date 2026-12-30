export type Category = 'filmes' | 'series' | 'animes' | 'desenhos';

export interface VideoSource {
  type: 'mp4' | 'hls';
  src: string;
  /** true quando o vídeo for um conteúdo licenciado definitivo */
  licensed?: boolean;
}

export interface Episode {
  id: string;
  number: number;
  title: string;
  duration: string;
  thumbnail: string;
  video: VideoSource;
}

export interface Title {
  id: string;
  name: string;
  category: Category;
  year: number;
  rating: number;
  ageRating: string;
  duration: string;
  genres: string[];
  synopsis: string;
  poster: string;
  backdrop: string;
  featured?: boolean;
  trending?: boolean;
  episodes?: Episode[];
  video: VideoSource;
}
