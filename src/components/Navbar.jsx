import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon';

const navLinks = [
  { to: '/',         label: 'الرئيسية' },
  { to: '/services', label: 'خدماتنا'  },
  { to: '/about',    label: 'من نحن'   },
  { to: '/contact',  label: 'تواصل معنا'},
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      <header
        style={{
          position:       'fixed',
          top: 0, left: 0, right: 0,
          zIndex:         1000,
          background:     scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(20px)',
          borderBottom:   scrolled ? '1px solid var(--gray-200)' : '1px solid transparent',
          boxShadow:      scrolled ? 'var(--shadow-sm)' : 'none',
          transition:     'all 0.4s cubic-bezier(0.4,0,0.2,1)',
          padding:        '0 clamp(1rem, 4vw, 2.5rem)',
        }}
      >
        <nav style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 80 }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
            <img
              src="/images/logo.png"
              alt="حوسة ونص"
              style={{ height: 54, width: 'auto', objectFit: 'contain' }}
              onError={e => { e.target.style.display = 'none'; }}
            />
          </Link>

          {/* Desktop Nav */}
          <ul className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', listStyle: 'none' }}>
            {navLinks.map(link => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  style={({ isActive }) => ({
                    display: 'inline-block', padding: '0.5rem 1.1rem', borderRadius: 'var(--radius-full)',
                    fontWeight: isActive ? 700 : 500, fontSize: '1rem',
                    color: isActive ? 'var(--white)' : 'var(--gray-700)',
                    background: isActive ? 'linear-gradient(135deg,var(--teal),var(--teal-dark))' : 'transparent',
                    transition: 'var(--transition)',
                  })}
                  onMouseEnter={e => { if (!e.currentTarget.style.background.includes('linear')) { e.currentTarget.style.background = 'var(--teal-light)'; e.currentTarget.style.color = 'var(--teal)'; } }}
                  onMouseLeave={e => { const active = e.currentTarget.getAttribute('aria-current') === 'page'; if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--gray-700)'; } }}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to="/contact" className="btn btn-primary" style={{ marginRight: '1rem', padding: '0.6rem 1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                اطلب خدمتك
                <Icon icon="mdi:arrow-left" size={18} />
              </Link>
            </li>
          </ul>

          {/* Burger */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="burger-btn"
            aria-label="قائمة التنقل"
            style={{
              display: 'none', background: menuOpen ? 'var(--teal-light)' : 'transparent',
              border: '2px solid var(--gray-200)', borderRadius: 'var(--radius-sm)',
              width: 44, height: 44, alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', gap: 5, padding: 8, cursor: 'pointer', transition: 'var(--transition)',
            }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block', width: i === 1 ? (menuOpen ? 16 : 24) : 24, height: 2,
                background: 'var(--gray-700)', borderRadius: 2, transition: 'var(--transition)', transformOrigin: 'center',
                transform: menuOpen ? (i === 0 ? 'rotate(45deg) translate(5px, 5px)' : i === 1 ? 'scaleX(0)' : 'rotate(-45deg) translate(5px, -5px)') : 'none',
              }} />
            ))}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <div
        style={{
          position: 'fixed', top: 80, right: 0, left: 0, zIndex: 999,
          background: 'rgba(255,255,255,0.98)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--gray-200)', boxShadow: 'var(--shadow-lg)',
          padding: menuOpen ? '1.5rem clamp(1rem,4vw,2.5rem)' : '0',
          maxHeight: menuOpen ? 400 : 0, overflow: 'hidden',
          transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navLinks.map(link => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                style={({ isActive }) => ({
                  display: 'block', padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-md)',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--white)' : 'var(--gray-700)',
                  background: isActive ? 'linear-gradient(135deg,var(--teal),var(--teal-dark))' : 'transparent',
                  fontSize: '1.05rem', transition: 'var(--transition)',
                })}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li style={{ paddingTop: '0.5rem' }}>
            <Link to="/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              اطلب خدمتك الآن
            </Link>
          </li>
        </ul>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .burger-btn  { display: flex !important; }
        }
      `}</style>
    </>
  );
}