import { Link } from 'react-router-dom';
import { Play, Plus, Check, Star } from 'lucide-react';
import type { Title } from '@/types';
import { useFavorites } from '@/context/FavoritesContext';

export function TitleCard({ title, progress = 0 }: { title: Title; progress?: number }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(title.id);

  return (
    <Link
      to={`/titulo/${title.id}`}
      className="group relative block rounded-xl overflow-hidden bg-base-card border border-base-line hover:border-neon-purple/60 hover:shadow-neon-purple transition-all duration-300"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={title.poster}
          alt={title.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-transparent opacity-90" />
        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur text-xs font-semibold text-neon-blue flex items-center gap-1">
          <Star className="w-3 h-3" fill="currentColor" />
          {title.rating.toFixed(1)}
        </span>
        <div className="absolute bottom-2 left-2 right-2 flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <span className="btn-neon w-9 h-9 rounded-full flex items-center justify-center shrink-0">
            <Play className="w-4 h-4 text-white" fill="currentColor" />
          </span>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(title.id);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
              fav
                ? 'bg-neon-purple/30 border-neon-purple text-white'
                : 'bg-black/60 border-white/20 text-white hover:border-neon-blue'
            }`}
            aria-label={fav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          >
            {fav ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        </div>
        {progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
            <div className="h-full bg-gradient-to-r from-neon-purple to-neon-blue" style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-white text-sm truncate">{title.name}</h3>
        <p className="text-xs text-slate-400 mt-0.5">
          {title.year} • {title.genres[0]} • {title.duration}
        </p>
      </div>
    </Link>
  );
}
