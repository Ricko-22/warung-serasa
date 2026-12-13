import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, RESTAURANT_INFO, createWhatsAppUrl } from '../data/restaurantData';
import '../styles/navbar.css';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    setActiveSection(id);
  };

  const whatsappQuickUrl = createWhatsAppUrl(
    'Halo Rumah Makan Serasa, saya ingin menanyakan informasi menu dan pemesanan.'
  );

  return (
    <header
      className={`navbar ${isScrolled ? 'navbar--scrolled' : 'navbar--top'}`}
    >
      <div className="page-container navbar__inner">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#beranda"
          onClick={() => handleLinkClick('beranda')}
          className="navbar__brand"
        >
          {RESTAURANT_INFO.name}
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Navigasi Utama"
          className="navbar__links"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`navbar__underline ${isActive ? 'navbar__underline--active' : ''}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Toggle */}
        <div className="navbar__actions">
          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__cta"
          >
            Pesan Sekarang
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="navbar__toggle"
          >
            {isOpen ? (
              <X className="navbar__toggle-icon" />
            ) : (
              <Menu className="navbar__toggle-icon" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi Seluler"
          className="navbar__drawer"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`navbar__drawer-link ${isActive ? 'navbar__drawer-link--active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="navbar__drawer-footer">
            <a
              href={whatsappQuickUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="navbar__drawer-cta"
            >
              Pesan via WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
