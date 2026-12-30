import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { ProfilesProvider } from '@/context/ProfilesContext';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { Navbar } from '@/components/Navbar';
import { RequireAuth } from '@/components/RequireAuth';
import { HomePage } from '@/pages/HomePage';
import { CatalogPage } from '@/pages/CatalogPage';
import { SearchPage } from '@/pages/SearchPage';
import { DetailsPage } from '@/pages/DetailsPage';
import { FavoritesPage } from '@/pages/FavoritesPage';
import { AuthPage } from '@/pages/AuthPage';
import { ForgotPasswordPage } from '@/pages/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/ResetPasswordPage';
import { ProfilesPage } from '@/pages/ProfilesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <ProfilesProvider>
        <FavoritesProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/catalogo" element={<CatalogPage />} />
                  <Route path="/busca" element={<SearchPage />} />
                  <Route path="/titulo/:id" element={<DetailsPage />} />
                  <Route path="/entrar" element={<AuthPage />} />
                  <Route path="/esqueci-senha" element={<ForgotPasswordPage />} />
                  <Route path="/recuperar-senha" element={<ResetPasswordPage />} />
                  <Route
                    path="/perfis"
                    element={
                      <RequireAuth>
                        <ProfilesPage />
                      </RequireAuth>
                    }
                  />
                  <Route
                    path="/favoritos"
                    element={
                      <RequireAuth>
                        <FavoritesPage />
                      </RequireAuth>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <footer className="border-t border-base-line py-6 text-center text-xs text-slate-500">
                FLIXORA © 2026 — Plataforma de streaming. Conteúdos de demonstração; estrutura
                pronta para vídeos licenciados.
              </footer>
            </div>
          </BrowserRouter>
        </FavoritesProvider>
      </ProfilesProvider>
    </AuthProvider>
  );
}
