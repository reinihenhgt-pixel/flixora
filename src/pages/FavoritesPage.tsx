import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { TitleCard } from '@/components/TitleCard';
import { getById } from '@/services/catalog';
import { useFavorites } from '@/context/FavoritesContext';
import { useAuth } from '@/context/AuthContext';
import { useProfiles } from '@/context/ProfilesContext';

export function FavoritesPage() {
  const { favorites, error } = useFavorites();
  const { user } = useAuth();
  const { activeProfile } = useProfiles();

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 pt-32 pb-16 text-center animate-fade-in">
        <Heart className="w-12 h-12 text-neon-purple mx-auto mb-4" />
        <h1 className="font-display text-2xl font-black text-white mb-2">Minha lista</h1>
        <p className="text-slate-400 mb-6">Entre na sua conta para ver seus favoritos.</p>
        <Link to="/entrar" className="btn-neon inline-block px-6 py-3 rounded-xl text-white font-semibold">
          Entrar
        </Link>
      </div>
    );
  }

  if (!activeProfile) {
    return (
      <div className="max-w-7xl mx-auto px-4 pt-32 pb-16 text-center animate-fade-in">
        <h1 className="font-display text-2xl font-black text-white mb-2">Escolha um perfil</h1>
        <p className="text-slate-400 mb-6">Seus favoritos ficam salvos em cada perfil.</p>
        <Link to="/perfis" className="btn-neon inline-block px-6 py-3 rounded-xl text-white font-semibold">
          Escolher perfil
        </Link>
      </div>
    );
  }

  const items = Array.from(favorites)
    .map((contentId) => getById(contentId))
    .filter((t) => t !== undefined);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16 animate-fade-in">
      <h1 className="font-display text-2xl md:text-3xl font-black text-white text-glow mb-2">
        Favoritos de {activeProfile.name}
      </h1>
      <p className="text-slate-400 mb-8">
        {items.length} {items.length === 1 ? 'título salvo' : 'títulos salvos'}
      </p>

      {error && (
        <p className="mb-6 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/40 text-red-300 text-sm">
          {error}
        </p>
      )}

      {items.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <p className="text-white font-semibold mb-1">Sua lista está vazia</p>
          <p className="text-slate-400 text-sm mb-6">
            Toque no ícone + nos títulos para salvá-los aqui.
          </p>
          <Link to="/catalogo" className="btn-neon inline-block px-6 py-3 rounded-xl text-white font-semibold">
            Explorar catálogo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((t) => (
            <TitleCard key={t.id} title={t} />
          ))}
        </div>
      )}
    </div>
  );
}
