import { createContext, useContext, useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';

export interface Profile {
  id: string;
  name: string;
  avatar: string;
}

interface ProfilesContextValue {
  profiles: Profile[];
  activeProfile: Profile | null;
  loading: boolean;
  error: string | null;
  selectProfile: (profile: Profile) => void;
  clearActiveProfile: () => void;
  createProfile: (name: string, avatar: string) => Promise<{ error: string | null }>;
  deleteProfile: (id: string) => Promise<{ error: string | null }>;
  refresh: () => Promise<void>;
}

const ProfilesContext = createContext<ProfilesContextValue | null>(null);

const STORAGE_KEY = 'flixora:active-profile';

export function ProfilesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!user) {
      setProfiles([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase
      .from('profiles')
      .select('id, name, avatar')
      .order('created_at', { ascending: true });
    if (err) {
      setError('Não foi possível carregar os perfis.');
      setProfiles([]);
    } else {
      setProfiles(data ?? []);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    setActiveProfile(null);
    if (user) {
      refresh();
    } else {
      setProfiles([]);
      setLoading(false);
    }
  }, [user, refresh]);

  useEffect(() => {
    if (profiles.length === 0) return;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return;
    const match = profiles.find((p) => p.id === stored);
    if (match) setActiveProfile(match);
  }, [profiles]);

  const selectProfile = useCallback((profile: Profile) => {
    setActiveProfile(profile);
    localStorage.setItem(STORAGE_KEY, profile.id);
  }, []);

  const clearActiveProfile = useCallback(() => {
    setActiveProfile(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const createProfile = useCallback(
    async (name: string, avatar: string) => {
      if (!user) return { error: 'Você precisa estar conectado.' };
      if (profiles.length >= 5) return { error: 'Limite de 5 perfis por conta.' };
      const { error: err } = await supabase.from('profiles').insert({ name, avatar });
      if (err) return { error: 'Não foi possível criar o perfil.' };
      await refresh();
      return { error: null };
    },
    [user, profiles.length, refresh]
  );

  const deleteProfile = useCallback(
    async (id: string) => {
      const { error: err } = await supabase.from('profiles').delete().eq('id', id);
      if (err) return { error: 'Não foi possível excluir o perfil.' };
      if (activeProfile?.id === id) clearActiveProfile();
      await refresh();
      return { error: null };
    },
    [activeProfile, clearActiveProfile, refresh]
  );

  return (
    <ProfilesContext.Provider
      value={{
        profiles,
        activeProfile,
        loading,
        error,
        selectProfile,
        clearActiveProfile,
        createProfile,
        deleteProfile,
        refresh,
      }}
    >
      {children}
    </ProfilesContext.Provider>
  );
}

export function useProfiles(): ProfilesContextValue {
  const ctx = useContext(ProfilesContext);
  if (!ctx) throw new Error('useProfiles deve ser usado dentro de ProfilesProvider');
  return ctx;
}
