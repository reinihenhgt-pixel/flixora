import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Home, LayoutGrid, Search, Heart, LogOut, User as UserIcon, X, Menu } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import { useProfiles } from '@/context/ProfilesContext';

const navItems = [
  { to: '/', label: 'Início', icon: Home },
  { to: '/catalogo', label: 'Catálogo', icon: LayoutGrid },
  { to: '/busca', label: 'Buscar', icon: Search },
  { to: '/favoritos', label: 'Favoritos', icon: Heart },
];

export function Navbar() {
  const { user, signOut } = useAuth();
  const { activeProfile, profiles } = useProfiles();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/entrar');
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'text-white bg-white/10 shadow-neon-blue'
        : 'text-slate-400 hover:text-white hover:bg-white/5'
    }`;

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-base/85 backdrop-blur-xl border-b border-base-line">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Logo size="sm" />

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass} end={item.to === '/'}>
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {user && activeProfile && (
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center text-white font-bold">
                {activeProfile.name.charAt(0).toUpperCase()}
              </span>
              <span className="hidden lg:inline">{activeProfile.name}</span>
            </div>
          )}
          {user ? (
            <div className="flex items-center gap-2">
              {profiles.length > 1 && (
                <Link
                  to="/perfis"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
                  title="Trocar perfil"
                >
                  <UserIcon className="w-5 h-5" />
                </Link>
              )}
              <button
                onClick={handleSignOut}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
                title="Sair"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link
              to="/entrar"
              className="btn-neon px-4 py-2 rounded-lg text-sm font-semibold text-white"
            >
              Entrar
            </Link>
          )}
        </div>

        <button
          className="md:hidden p-2 text-slate-300"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-base-line bg-base-soft/95 backdrop-blur-xl px-4 py-3 space-y-1 animate-fade-in">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium ${
                  isActive ? 'text-white bg-white/10' : 'text-slate-400'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
          {user ? (
            <div className="pt-2 border-t border-base-line space-y-1">
              {activeProfile && (
                <div className="flex items-center gap-2 px-3 py-2 text-slate-300">
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center text-white text-sm font-bold">
                    {activeProfile.name.charAt(0).toUpperCase()}
                  </span>
                  {activeProfile.name}
                </div>
              )}
              <Link
                to="/perfis"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400"
              >
                <UserIcon className="w-5 h-5" />
                Perfis
              </Link>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-400 w-full text-left"
              >
                <LogOut className="w-5 h-5" />
                Sair
              </button>
            </div>
          ) : (
            <Link
              to="/entrar"
              onClick={() => setMenuOpen(false)}
              className="btn-neon block text-center px-4 py-3 rounded-lg text-white font-semibold"
            >
              Entrar
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
