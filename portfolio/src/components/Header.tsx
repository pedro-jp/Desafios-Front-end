import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { PERSON } from '../data/portfolioData';

export type NavId = 'sobre' | 'projetos' | 'trajetoria' | 'contato';

interface HeaderProps {
  activeId: NavId;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (id: NavId) => void;
}

const NAV_ITEMS: { id: NavId; label: string }[] = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'contato', label: 'Contato' },
];

export function Header({ activeId, theme, onToggleTheme, onNavigate }: HeaderProps) {
  const [hovered, setHovered] = useState<NavId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const highlight = hovered ?? activeId;

  const go = (id: NavId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <a
          href="#sobre"
          className="brand-link pressable"
          onClick={(e) => {
            e.preventDefault();
            go('sobre');
          }}
        >
          <span className="brand-badge" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 64 64" fill="none">
              <rect x="2" y="2" width="60" height="60" rx="16" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="2.5" />
              <path d="M 23 20 L 23 37 C 23 41.5 20 44 16 44 C 13.5 44 11.5 43 10.5 41.5" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 33 44 L 33 20 L 43 20 C 48 20 51 23 51 28 C 51 33 48 36 43 36 L 33 36" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="51" cy="43" r="3.5" fill="#10b981" />
            </svg>
          </span>
          <span>{PERSON.name}</span>
          <span className="brand-handle">{PERSON.handle}</span>
        </a>

        <nav
          className="header-nav"
          aria-label="Navegação"
          onMouseLeave={() => setHovered(null)}
        >
          {NAV_ITEMS.map((item) => {
            const isHighlighted = highlight === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`header-nav__link pressable ${activeId === item.id ? 'is-active' : ''}`}
                onMouseEnter={() => setHovered(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="header-nav-pill"
                    className="header-nav__pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="header-tools">
          <a
            href={PERSON.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="icon-square pressable"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href={PERSON.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="icon-square pressable"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>

          <button
            type="button"
            className="icon-square pressable"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                style={{ display: 'inline-flex' }}
                initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.18 }}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            className="icon-square mobile-menu-btn pressable"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-panel"
            aria-label="Menu mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
