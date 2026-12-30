import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import { useProfiles } from '@/context/ProfilesContext';

interface FavoritesContextValue {
  favorites: Set<string>;
  loading: boolean;
  error: string | null;
  isFavorite: (contentId: string) => boolean;
  toggleFavorite: (contentId: string) => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { activeProfile } = useProfiles();
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!user || !activeProfile) {
      setFavorites(new Set());
      return;
    }
    setLoading(true);
    setError(null);
    supabase
      .from('favorites')
      .select('content_id')
      .eq('profile_id', activeProfile.id)
      .then(({ data, error: err }) => {
        if (cancelled) return;
        if (err) setError('Não foi possível carregar seus favoritos.');
        else setFavorites(new Set((data ?? []).map((r: { content_id: string }) => r.content_id)));
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user, activeProfile]);

  const toggleFavorite = useCallback(
    async (contentId: string) => {
      if (!user || !activeProfile) return;
      const isFav = favorites.has(contentId);
      setFavorites((prev) => {
        const next = new Set(prev);
        if (isFav) next.delete(contentId);
        else next.add(contentId);
        return next;
      });
      if (isFav) {
        const { error: err } = await supabase
          .from('favorites')
          .delete()
          .eq('profile_id', activeProfile.id)
          .eq('content_id', contentId);
        if (err) {
          setError('Não foi possível remover dos favoritos.');
          setFavorites((prev) => new Set(prev).add(contentId));
        }
      } else {
        const { error: err } = await supabase
          .from('favorites')
          .insert({ profile_id: activeProfile.id, content_id: contentId });
        if (err) {
          setError('Não foi possível adicionar aos favoritos.');
          setFavorites((prev) => {
            const next = new Set(prev);
            next.delete(contentId);
            return next;
          });
        }
      }
    },
    [user, activeProfile, favorites]
  );

  const isFavorite = useCallback((contentId: string) => favorites.has(contentId), [favorites]);

  return (
    <FavoritesContext.Provider value={{ favorites, loading, error, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites deve ser usado dentro de FavoritesProvider');
  return ctx;
}
