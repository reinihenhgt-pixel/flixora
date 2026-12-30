import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Play, Plus, Check, Star, ArrowLeft, Clock } from 'lucide-react';
import { getById } from '@/services/catalog';
import { Player } from '@/components/Player';
import { TitleCard } from '@/components/TitleCard';
import { useFavorites } from '@/context/FavoritesContext';
import { useAuth } from '@/context/AuthContext';

export function DetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const title = id ? getById(id) : undefined;
  const { isFavorite, toggleFavorite } = useFavorites();
  const { user } = useAuth();
  const [playing, setPlaying] = useState(false);
  const [activeEpisode, setActiveEpisode] = useState<string | null>(null);

  useEffect(() => {
    document.title = title ? `${title.name} | FLIXORA` : 'FLIXORA';
    window.scrollTo(0, 0);
    setActiveEpisode(null);
    return () => {
      document.title = 'FLIXORA — Streaming do Futuro';
    };
  }, [title]);

  if (!title) {
    return (
      <div className="max-w-7xl mx-auto px-4 pt-32 pb-16 text-center">
        <p className="text-white font-semibold text-xl mb-4">Título não encontrado.</p>
        <Link to="/catalogo" className="btn-neon inline-block px-6 py-3 rounded-xl text-white font-semibold">
          Voltar ao catálogo
        </Link>
      </div>
    );
  }

  const fav = isFavorite(title.id);
  const episode = title.episodes?.find((e) => e.id === activeEpisode);

  if (playing) {
    return (
      <Player
        title={title}
        video={episode ? episode.video : title.video}
        episode={episode}
      />
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="relative h-[50vh] md:h-[60vh] min-h-[360px]">
        <img src={title.backdrop} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/50 to-base/20" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-24 left-4 md:left-8 z-10 w-10 h-10 rounded-full bg-base-card/80 border border-base-line backdrop-blur flex items-center justify-center text-white hover:shadow-neon-blue"
          aria-label="Voltar"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-40 md:-mt-48 relative pb-16">
        <div className="flex flex-col md:flex-row gap-8">
          <img
            src={title.poster}
            alt={title.name}
            className="w-40 md:w-64 rounded-xl border border-base-line shadow-glow-soft shrink-0 aspect-video object-cover"
          />
          <div className="flex-1 md:pt-24">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span className="flex items-center gap-1 text-neon-blue font-semibold">
                <Star className="w-4 h-4" fill="currentColor" />
                {title.rating.toFixed(1)}
              </span>
              <span>{title.year}</span>
              <span className="border border-slate-500 rounded px-1.5 text-xs">{title.ageRating}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {title.duration}
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-black text-white text-glow mt-2">
              {title.name}
            </h1>
            <div className="flex flex-wrap gap-2 mt-3">
              {title.genres.map((g) => (
                <span
                  key={g}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-neon-purple/15 text-fuchsia-300 border border-neon-purple/30"
                >
                  {g}
                </span>
              ))}
            </div>
            <p className="mt-4 text-slate-300 leading-relaxed max-w-2xl">{title.synopsis}</p>

            <div className="flex flex-wrap items-center gap-3 mt-6">
              <button
                onClick={() => setPlaying(true)}
                className="btn-neon inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white"
              >
                <Play className="w-5 h-5" fill="currentColor" />
                {title.episodes ? 'Assistir T1 E1' : 'Assistir agora'}
              </button>
              <button
                onClick={() => (user ? toggleFavorite(title.id) : navigate('/entrar'))}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold border transition-colors ${
                  fav
                    ? 'bg-neon-purple/20 border-neon-purple text-white'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/15'
                }`}
              >
                {fav ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                {fav ? 'Nos favoritos' : 'Minha lista'}
              </button>
            </div>
          </div>
        </div>

        {title.episodes && title.episodes.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-white mb-4">Episódios</h2>
            <div className="space-y-3">
              {title.episodes.map((e) => (
                <button
                  key={e.id}
                  onClick={() => {
                    setActiveEpisode(e.id);
                    setPlaying(true);
                  }}
                  className={`w-full flex items-center gap-4 p-3 rounded-xl border text-left transition-all ${
                    activeEpisode === e.id
                      ? 'border-neon-blue bg-neon-blue/5'
                      : 'border-base-line bg-base-card hover:border-neon-purple/50'
                  }`}
                >
                  <span className="w-8 text-center font-display font-bold text-neon-blue shrink-0">
                    {e.number}
                  </span>
                  <img
                    src={e.thumbnail}
                    alt=""
                    className="w-28 md:w-40 aspect-video object-cover rounded-lg shrink-0"
                  />
                  <span className="flex-1 min-w-0">
                    <span className="block font-semibold text-white truncate">{e.title}</span>
                    <span className="block text-sm text-slate-400 mt-1">{e.duration}</span>
                  </span>
                  <Play className="w-5 h-5 text-slate-400 shrink-0" fill="currentColor" />
                </button>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
