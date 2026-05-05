// ============================================================
// NAVBAR — Barra de navegação superior fixa
// ✏️ Para mudar os links do menu: edite o array 'navLinks'
// ✏️ Para mudar a logo: altere o src da <img> dentro do <Link to="/">
// ✏️ Para mudar a altura da navbar: altere 'h-20' no <div> abaixo
// ============================================================
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { lojaClient } from '@/api/lojaClient';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../img/Logo.png';

export default function Navbar({ cartCount, onCartOpen }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    lojaClient.auth.me().then(setUser).catch(() => setUser(null));
  }, []);

  const navLinks = [
    { label: 'COLEÇÃO', path: '/' },
    { label: 'CAMISETAS', path: '/camisetas' },
    { label: 'CHAVEIROS', path: '/chaveiros' },
  ];

  const handleLogin = () => {
    lojaClient.auth.redirectToLogin(window.location.pathname);
  };

  const handleLogout = () => {
    lojaClient.auth.logout('/');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-xl shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <img
                src={logoImg}
                alt="Cyenny Boutique"
                className="h-16 md:h-20 w-auto object-contain"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs font-body font-medium tracking-[0.2em] transition-colors duration-300 hover:text-accent ${
                    location.pathname === link.path
                      ? 'text-accent'
                      : 'text-foreground/70'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Cart */}
              <button
                onClick={onCartOpen}
                className="relative p-2.5 rounded-full hover:bg-foreground/5 transition-all duration-300 group"
              >
                <ShoppingBag className="w-5 h-5 text-foreground/70 group-hover:text-accent transition-colors" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              {/* Login/User */}
              {user ? (
                <div className="hidden md:flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                    <span className="text-xs font-semibold text-accent">
                      {user.full_name?.charAt(0) || user.email?.charAt(0)?.toUpperCase()}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-xs font-body font-medium tracking-wider text-foreground/50 hover:text-accent transition-colors"
                  >
                    SAIR
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleLogin}
                  className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-foreground/10 hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 group"
                >
                  <User className="w-4 h-4 text-foreground/60 group-hover:text-accent transition-colors" />
                  <span className="text-xs font-body font-medium tracking-wider text-foreground/60 group-hover:text-accent transition-colors">
                    ENTRAR
                  </span>
                </button>
              )}

              {/* Mobile Menu */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-full hover:bg-foreground/5 transition-colors"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-24 z-40 bg-background/95 backdrop-blur-xl border-b border-border p-6 md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm font-body font-medium tracking-[0.15em] ${
                    location.pathname === link.path ? 'text-accent' : 'text-foreground/70'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-border">
                {user ? (
                  <button onClick={handleLogout} className="text-sm font-body text-foreground/50">
                    SAIR ({user.full_name || user.email})
                  </button>
                ) : (
                  <button onClick={handleLogin} className="flex items-center gap-2 text-sm font-body text-foreground/70">
                    <User className="w-4 h-4" /> ENTRAR
                  </button>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
