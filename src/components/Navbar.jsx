import { useState, useEffect } from 'react';
import SocialLinks from './SocialLinks';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Our Work', href: '#programs' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Team', href: '#team' },
    { label: 'Impact', href: '#impact' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
         {/* ===== LOGO IMAGE (Top Left) ===== */}
        <a href="#" className="logo-link" aria-label="Helping Hands Foundation Home">
          <img
            src="/images/logo.png"
            alt="Helping Hands Foundation"
            className="logo-img"
          />
        </a>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          {/* ⬅️ DONATE BUTTON PEHLE (upar) */}
          <a href="#donate" className="btn btn-primary nav-donate">
            Donate Now
          </a>

          {/* ⬅️ SOCIAL LINKS NEECHE */}
          <SocialLinks variant="navbar" />
          <button
            className="hamburger"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </nav>
  );
}