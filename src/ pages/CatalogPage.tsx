import { useState } from 'react';
import { TitleCard } from '@/components/TitleCard';
import { getByCategory } from '@/services/catalog';
import { categories } from '@/data/catalog';
import type { Category } from '@/types';

type Filter = Category | 'todos';

export function CatalogPage() {
  const [filter, setFilter] = useState<Filter>('todos');
  const titles = getByCategory(filter);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16 animate-fade-in">
      <h1 className="font-display text-2xl md:text-3xl font-black text-white text-glow mb-6">
        Catálogo completo
      </h1>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-6" style={{ scrollbarWidth: 'none' }}>
        {categories.map((c: { key: Filter; label: string }) => (
          <button
            key={c.key}
            onClick={() => setFilter(c.key)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap border transition-all ${
              filter === c.key
                ? 'btn-neon text-white border-transparent'
                : 'bg-base-card border-base-line text-slate-300 hover:border-neon-blue/50 hover:text-white'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {titles.length === 0 ? (
        <p className="text-slate-400 py-16 text-center">Nenhum título nesta categoria.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {titles.map((t) => (
            <TitleCard key={t.id} title={t} />
          ))}
        </div>
      )}
    </div>
  );
}
