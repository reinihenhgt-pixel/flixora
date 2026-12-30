import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Sparkles } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import { useProfiles } from '@/context/ProfilesContext';

export function AuthPage() {
  const { user, signIn, signUp, loading: authLoading } = useAuth();
  const { profiles } = useProfiles();
  const navigate = useNavigate();
  const location = useLocation();
  const isLogin = new URLSearchParams(location.search).get('modo') !== 'cadastro';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (location.state && typeof location.state === 'object' && 'passwordUpdated' in location.state) {
      setNotice('Senha atualizada com sucesso! Entre com a nova senha.');
    }
  }, [location.state]);

  useEffect(() => {
    if (!authLoading && user) {
      navigate(profiles.length > 0 ? '/perfis' : '/perfis', { replace: true });
    }
  }, [user, authLoading, profiles.length, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const result = isLogin ? await signIn(email, password) : await signUp(email, password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
    } else if (!isLogin) {
      navigate('/perfis?novo=1', { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 animate-fade-in">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-neon-blue/15 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Logo size="lg" />
        </div>

        <div className="neon-border rounded-2xl p-6 md:p-8">
          <h1 className="font-display text-xl font-bold text-white text-center">
            {isLogin ? 'Acesse sua conta' : 'Crie sua conta'}
          </h1>
          <p className="text-slate-400 text-sm text-center mt-1 mb-6 flex items-center justify-center gap-1">
            <Sparkles className="w-4 h-4 text-neon-blue" />
            O streaming do futuro começa aqui
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1.5">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@exemplo.com"
                  className="w-full bg-base-soft border border-base-line rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-neon-blue transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-1.5">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  id="password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo de 6 caracteres"
                  className="w-full bg-base-soft border border-base-line rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-neon-blue transition-colors"
                />
              </div>
            </div>

            {notice && (
              <p className="px-4 py-3 rounded-lg bg-neon-blue/10 border border-neon-blue/40 text-neon-blue text-sm">
                {notice}
              </p>
            )}

            {error && (
              <p className="px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/40 text-red-300 text-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-neon w-full py-3 rounded-xl font-semibold text-white disabled:opacity-60"
            >
              {submitting ? 'Aguarde...' : isLogin ? 'Entrar' : 'Criar conta'}
            </button>
          </form>

          {isLogin && (
            <p className="text-center text-sm mt-4">
              <Link
                to="/esqueci-senha"
                className="text-slate-400 hover:text-neon-blue font-medium transition-colors"
              >
                Esqueceu a senha?
              </Link>
            </p>
          )}

          <p className="text-center text-sm text-slate-400 mt-6">
            {isLogin ? 'Ainda não tem conta? ' : 'Já tem uma conta? '}
            <Link
              to={isLogin ? '/entrar?modo=cadastro' : '/entrar'}
              className="text-neon-blue font-semibold hover:underline"
            >
              {isLogin ? 'Cadastre-se' : 'Entrar'}
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          Ao continuar, você concorda com os termos de uso do FLIXORA.
        </p>
      </div>
    </div>
  );
}
