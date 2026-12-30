import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, Trash2, Rocket, Ghost, Bot, Cat, Sparkles, X } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import { useProfiles } from '@/context/ProfilesContext';
import { Spinner } from '@/components/Spinner';

export const AVATARS = [
  { key: 'rocket', label: 'Foguete', Icon: Rocket },
  { key: 'ghost', label: 'Fantasma', Icon: Ghost },
  { key: 'bot', label: 'Robô', Icon: Bot },
  { key: 'cat', label: 'Gato', Icon: Cat },
  { key: 'alien', label: 'Alienígena', Icon: Sparkles },
  { key: 'x', label: 'Mistério', Icon: X },
];

export function ProfilesPage() {
  const { user, loading: authLoading } = useAuth();
  const { profiles, activeProfile, selectProfile, createProfile, deleteProfile, loading, error } =
    useProfiles();
  const navigate = useNavigate();
  const location = useLocation();
  const isCreating = new URLSearchParams(location.search).get('novo') === '1';

  const [mode, setMode] = useState<'list' | 'create'>(isCreating ? 'create' : 'list');
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0].key);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  if (authLoading || (loading && user)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner label="Carregando perfis..." />
      </div>
    );
  }

  if (!user) {
    navigate('/entrar', { replace: true });
    return null;
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!name.trim()) {
      setFormError('Digite um nome para o perfil.');
      return;
    }
    setSubmitting(true);
    const result = await createProfile(name.trim(), avatar);
    setSubmitting(false);
    if (result.error) {
      setFormError(result.error);
      return;
    }
    setName('');
    setMode('list');
    navigate('/perfis', { replace: true });
  };

  const handleSelect = (profileId: string) => {
    const profile = profiles.find((p) => p.id === profileId);
    if (!profile) return;
    selectProfile(profile);
    navigate('/');
  };

  const handleDelete = async (profileId: string) => {
    await deleteProfile(profileId);
    setConfirmDelete(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10 animate-fade-in">
      <div className="w-full max-w-4xl flex justify-between items-center">
        <Logo size="sm" />
      </div>

      {mode === 'list' ? (
        <div className="w-full max-w-4xl flex-1 flex flex-col items-center justify-center py-10">
          <h1 className="font-display text-2xl md:text-3xl font-black text-white text-glow mb-2 text-center">
            Quem está assistindo?
          </h1>
          <p className="text-slate-400 mb-10 text-center">
            Escolha um perfil para continuar. Cada perfil tem sua própria lista de favoritos.
          </p>

          {error && (
            <p className="mb-6 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/40 text-red-300 text-sm">
              {error}
            </p>
          )}

          <div className="flex flex-wrap justify-center gap-6">
            {profiles.map((p) => (
              <div key={p.id} className="relative group">
                <button
                  onClick={() => handleSelect(p.id)}
                  className={`flex flex-col items-center gap-3 w-28 md:w-32 p-3 rounded-2xl border transition-all ${
                    activeProfile?.id === p.id
                      ? 'border-neon-blue shadow-neon-blue bg-base-card'
                      : 'border-base-line bg-base-card/60 hover:border-neon-purple/60 hover:shadow-neon-purple'
                  }`}
                >
                  <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center text-white">
                    {(() => {
                      const av = AVATARS.find((a) => a.key === p.avatar) ?? AVATARS[0];
                      return <av.Icon className="w-8 h-8 md:w-10 md:h-10" />;
                    })()}
                  </span>
                  <span className="text-white font-semibold text-sm truncate w-full text-center">
                    {p.name}
                  </span>
                </button>
                {confirmDelete === p.id ? (
                  <div className="absolute inset-0 rounded-2xl bg-base/95 flex flex-col items-center justify-center gap-2 p-2 text-center">
                    <p className="text-xs text-slate-300">Excluir este perfil?</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="px-3 py-1.5 rounded-lg bg-red-500/80 text-white text-xs font-semibold"
                      >
                        Excluir
                      </button>
                      <button
                        onClick={() => setConfirmDelete(null)}
                        className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-semibold"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmDelete(p.id)}
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-base-card border border-base-line flex items-center justify-center text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                    aria-label={`Excluir perfil ${p.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}

            {profiles.length < 5 && (
              <button
                onClick={() => setMode('create')}
                className="flex flex-col items-center justify-center gap-3 w-28 md:w-32 p-3 rounded-2xl border border-dashed border-base-line bg-transparent hover:border-neon-blue text-slate-400 hover:text-white transition-all"
              >
                <span className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-dashed border-current flex items-center justify-center">
                  <Plus className="w-8 h-8" />
                </span>
                <span className="font-semibold text-sm">Novo perfil</span>
              </button>
            )}
          </div>

          <button
            onClick={() => navigate('/')}
            className="mt-12 text-slate-400 hover:text-white text-sm font-semibold transition-colors"
          >
            Continuar sem escolher →
          </button>
        </div>
      ) : (
        <div className="w-full max-w-md flex-1 flex flex-col justify-center py-10">
          <div className="neon-border rounded-2xl p-6 md:p-8">
            <h1 className="font-display text-xl font-bold text-white mb-1">Novo perfil</h1>
            <p className="text-slate-400 text-sm mb-6">
              Você pode criar até 5 perfis na sua conta.
            </p>

            <form onSubmit={handleCreate} className="space-y-5">
              <div>
                <label htmlFor="profile-name" className="block text-sm font-medium text-slate-300 mb-1.5">
                  Nome do perfil
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={20}
                  placeholder="Ex.: João, Família, Crianças"
                  className="w-full bg-base-soft border border-base-line rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-neon-blue transition-colors"
                />
              </div>

              <div>
                <p className="block text-sm font-medium text-slate-300 mb-2">Escolha um avatar</p>
                <div className="grid grid-cols-3 gap-3">
                  {AVATARS.map((a) => (
                    <button
                      key={a.key}
                      type="button"
                      onClick={() => setAvatar(a.key)}
                      className={`flex flex-col items-center gap-2 py-3 rounded-xl border transition-all ${
                        avatar === a.key
                          ? 'border-neon-blue bg-neon-blue/10 text-white shadow-neon-blue'
                          : 'border-base-line text-slate-400 hover:text-white hover:border-neon-purple/50'
                      }`}
                    >
                      <a.Icon className="w-7 h-7" />
                      <span className="text-xs">{a.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {formError && (
                <p className="px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/40 text-red-300 text-sm">
                  {formError}
                </p>
              )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-neon flex-1 py-3 rounded-xl font-semibold text-white disabled:opacity-60"
                >
                  {submitting ? 'Criando...' : 'Criar perfil'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('list');
                    navigate('/perfis', { replace: true });
                  }}
                  className="px-5 py-3 rounded-xl font-semibold bg-white/10 border border-white/20 text-white hover:bg-white/15"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
