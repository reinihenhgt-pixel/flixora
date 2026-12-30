import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus, Check, Star, Info } from 'lucide-react';
import { Row } from '@/components/Row';
import { TitleCard } from '@/components/TitleCard';
import { getFeatured, getTrending, getByCategory } from '@/services/catalog';
import { useFavorites } from '@/context/FavoritesContext';

export function HomePage() {
  const featured = getFeatured();
  const trending = getTrending();
  const movies = getByCategory('filmes');
  const series = getByCategory('series');
  const animes = getByCategory('animes');
  const cartoons = getByCategory('desenhos');
  const { isFavorite, toggleFavorite } = useFavorites();
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setHeroIndex((i) => (i + 1) % featured.length), 8000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const hero = featured[heroIndex];
  const fav = isFavorite(hero.id);

  return (
    <div className="animate-fade-in">
      <section className="relative h-[62vh] min-h-[420px] md:h-[75vh]">
        {featured.map((f, i) => (
          <img
            key={f.id}
            src={f.backdrop}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === heroIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/60 to-base/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-base/80 via-transparent to-transparent" />

        <div className="absolute bottom-12 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 md:px-8 max-w-2xl">
            <p className="text-neon-blue text-xs md:text-sm font-semibold tracking-[0.3em] uppercase mb-3 animate-pulse-glow">
              Destaque FLIXORA
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-black text-white text-glow leading-tight">
              {hero.name}
            </h1>
            <div className="flex items-center gap-3 mt-3 text-sm text-slate-300">
              <span className="flex items-center gap-1 text-neon-blue font-semibold">
                <Star className="w-4 h-4" fill="currentColor" />
                {hero.rating.toFixed(1)}
              </span>
              <span>{hero.year}</span>
              <span className="border border-slate-500 rounded px-1.5 text-xs">{hero.ageRating}</span>
              <span>{hero.duration}</span>
            </div>
            <p className="mt-3 text-slate-300 text-sm md:text-base leading-relaxed line-clamp-3 max-w-xl">
              {hero.synopsis}
            </p>
            <div className="flex items-center gap-3 mt-5">
              <Link
                to={`/titulo/${hero.id}`}
                className="btn-neon inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white"
              >
                <Play className="w-5 h-5" fill="currentColor" />
                Assistir
              </Link>
              <button
                onClick={() => toggleFavorite(hero.id)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold border backdrop-blur transition-colors ${
                  fav
                    ? 'bg-neon-purple/20 border-neon-purple text-white'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/15'
                }`}
              >
                {fav ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                {fav ? 'Nos favoritos' : 'Minha lista'}
              </button>
              <Link
                to={`/titulo/${hero.id}`}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold bg-white/10 border border-white/20 text-white hover:bg-white/15 backdrop-blur"
              >
                <Info className="w-5 h-5" />
                Detalhes
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {featured.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === heroIndex ? 'w-8 bg-gradient-to-r from-neon-purple to-neon-blue' : 'w-3 bg-white/30'
              }`}
              aria-label={`Destaque ${i + 1}`}
            />
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-10">
        <Row title="Em alta agora">
          {trending.map((t) => (
            <div key={t.id} className="snap-start shrink-0 w-[240px] md:w-[300px]">
              <TitleCard title={t} />
            </div>
          ))}
        </Row>
        <Row title="Filmes">
          {movies.map((t) => (
            <div key={t.id} className="snap-start shrink-0 w-[240px] md:w-[300px]">
              <TitleCard title={t} />
            </div>
          ))}
        </Row>
        <Row title="Séries">
          {series.map((t) => (
            <div key={t.id} className="snap-start shrink-0 w-[240px] md:w-[300px]">
              <TitleCard title={t} />
            </div>
          ))}
        </Row>
        <Row title="Animes">
          {animes.map((t) => (
            <div key={t.id} className="snap-start shrink-0 w-[240px] md:w-[300px]">
              <TitleCard title={t} />
            </div>
          ))}
        </Row>
        <Row title="Desenhos">
          {cartoons.map((t) => (
            <div key={t.id} className="snap-start shrink-0 w-[240px] md:w-[300px]">
              <TitleCard title={t} />
            </div>
          ))}
        </Row>
      </div>
    </div>
  );
}
