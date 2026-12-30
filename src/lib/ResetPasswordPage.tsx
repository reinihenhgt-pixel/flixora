import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, CheckCircle2 } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { supabase } from '@/lib/supabase';

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (password !== confirm) {
      setError('As senhas não coincidem.');
      return;
    }
    setSubmitting(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setSubmitting(false);
    if (err) {
      setError(
        err.message.includes('session')
          ? 'Link inválido ou expirado. Solicite um novo link de recuperação.'
          : 'Não foi possível atualizar a senha. Tente novamente.'
      );
      return;
    }
    setDone(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 animate-fade-in relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-neon-blue/15 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Logo size="lg" />
        </div>

        <div className="neon-border rounded-2xl p-6 md:p-8">
          {done ? (
            <div className="text-center">
              <span className="mx-auto mb-4 w-14 h-14 rounded-full bg-neon-purple/15 border border-neon-purple/40 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-neon-purple" />
              </span>
              <h1 className="font-display text-xl font-bold text-white">Senha atualizada!</h1>
              <p className="text-slate-400 text-sm mt-2">
                Sua nova senha já está ativa. Faça login para voltar a assistir.
              </p>
              <button
                onClick={() => navigate('/entrar', { state: { passwordUpdated: true } })}
                className="btn-neon w-full py-3 rounded-xl font-semibold text-white mt-6"
              >
                Entrar agora
              </button>
            </div>
          ) : (
            <>
              <h1 className="font-display text-xl font-bold text-white text-center">
                Criar nova senha
              </h1>
              <p className="text-slate-400 text-sm text-center mt-1 mb-6">
                Escolha uma nova senha para a sua conta FLIXORA.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="new-password" className="block text-sm font-medium text-slate-300 mb-1.5">
                    Nova senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                      id="new-password"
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

                <div>
                  <label htmlFor="confirm-password" className="block text-sm font-medium text-slate-300 mb-1.5">
                    Confirmar nova senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                      id="confirm-password"
                      type="password"
                      required
                      minLength={6}
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      placeholder="Repita a nova senha"
                      className="w-full bg-base-soft border border-base-line rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-neon-blue transition-colors"
                    />
                  </div>
                </div>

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
                  {submitting ? 'Salvando...' : 'Salvar nova senha'}
                </button>
              </form>

              <p className="text-center text-sm text-slate-400 mt-6">
                Não pediu isso?{' '}
                <Link to="/entrar" className="text-neon-blue font-semibold hover:underline">
                  Voltar ao login
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
