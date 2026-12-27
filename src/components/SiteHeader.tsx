import { useEffect, useRef, useState } from 'react';
import BookingLink from './BookingLink';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';
import Logo from './Logo';

const navItems = ['Services', 'Projects', 'Process', 'About'];
const pages = [
  { id: 'prints', label: '3D Prints', href: '/3d-printing/' },
  { id: 'blog', label: 'Blog', href: '/blog/' },
];

/** Section links stay in-page on the landing page (`home`); other pages link back to it. */
export default function SiteHeader({ current }: { current: 'home' | 'prints' | 'blog' }) {
  const home = current === 'home';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('indielab-theme', next ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the theme still applies to this visit.
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#090b10' : '#ffffff');
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo home={home} />

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((label) => <a key={label} href={`${home ? '' : '/'}#${label.toLowerCase()}`}>{label}</a>)}
          {pages.map((page) => <a key={page.id} href={page.href} aria-current={page.id === current ? 'page' : undefined}>{page.label}</a>)}
        </nav>

        <div className="header-actions">
          <button className="icon-button theme-button" type="button" onClick={toggleTheme} aria-label={dark ? 'Use light mode' : 'Use dark mode'}>
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <BookingLink className="button button-small button-primary header-cta">Start a Project</BookingLink>
          <button ref={menuButtonRef} className="icon-button menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-menu">
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
        <nav className="container" aria-label="Mobile navigation">
          {navItems.map((label) => (
            <a key={label} href={`${home ? '' : '/'}#${label.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          {pages.map((page) => <a key={page.id} href={page.href} aria-current={page.id === current ? 'page' : undefined}>{page.label}</a>)}
          <BookingLink className="button button-primary" onOpen={() => setMenuOpen(false)}>Start a Project</BookingLink>
        </nav>
      </div>
    </header>
  );
}
