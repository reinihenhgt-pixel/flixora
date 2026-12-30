import { useEffect, useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { TitleCard } from '@/components/TitleCard';
import { search, getAll } from '@/services/catalog';

export function SearchPage() {
  const [query, setQuery] = useState('');
  const results = query.trim() ? search(query) : getAll();

  useEffect(() => {
    document.title = 'Buscar | FLIXORA';
    return () => {
      document.title = 'FLIXORA — Streaming do Futuro';
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16 animate-fade-in">
      <h1 className="font-display text-2xl md:text-3xl font-black text-white text-glow mb-6">
        Buscar títulos
      </h1>

      <div className="relative mb-8">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Pesquise por nome, gênero ou palavras da sinopse..."
          className="w-full bg-base-card border border-base-line rounded-xl pl-12 pr-4 py-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-neon-blue focus:shadow-neon-blue transition-all"
          autoFocus
        />
      </div>

      {results.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-white font-semibold mb-1">Nenhum resultado encontrado</p>
          <p className="text-slate-400 text-sm">Tente outro termo, como "neon" ou "aventura".</p>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-400 mb-4">
            {results.length} {results.length === 1 ? 'título encontrado' : 'títulos encontrados'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {results.map((t) => (
              <TitleCard key={t.id} title={t} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
