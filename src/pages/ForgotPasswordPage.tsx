import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, KeyRound, ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';

export function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const result = await resetPassword(email.trim());
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
    } else {
      setSent(true);
    }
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
          {sent ? (
            <div className="text-center">
              <span className="mx-auto mb-4 w-14 h-14 rounded-full bg-neon-blue/15 border border-neon-blue/40 flex items-center justify-center">
                <Mail className="w-7 h-7 text-neon-blue" />
              </span>
              <h1 className="font-display text-xl font-bold text-white">Verifique seu e-mail</h1>
              <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                Enviamos um link para <span className="text-white font-semibold">{email}</span>.
                Abra-o para criar uma nova senha. Se não encontrar, confira a caixa de spam.
              </p>
              <button
                onClick={() => navigate('/entrar')}
                className="btn-neon w-full py-3 rounded-xl font-semibold text-white mt-6"
              >
                Voltar ao login
              </button>
            </div>
          ) : (
            <>
              <h1 className="font-display text-xl font-bold text-white text-center">
                Recuperar senha
              </h1>
              <p className="text-slate-400 text-sm text-center mt-1 mb-6">
                Informe seu e-mail e enviaremos um link para você criar uma nova senha.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="recovery-email" className="block text-sm font-medium text-slate-300 mb-1.5">
                    E-mail
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                      id="recovery-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="voce@exemplo.com"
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
                  className="btn-neon w-full py-3 rounded-xl font-semibold text-white disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  <KeyRound className="w-5 h-5" />
                  {submitting ? 'Enviando...' : 'Enviar link de recuperação'}
                </button>
              </form>

              <Link
                to="/entrar"
                className="flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-white mt-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar ao login
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
