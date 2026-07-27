import { Menu, X, Search } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import WidgetCuaca from './WidgetCuaca';
import './Navigasi.css';

const Navigasi = ({ scrolled, onOpenSearch }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', href: '/' },
    { name: 'Sejarah', href: '/sejarah' },
    { name: 'Budaya', href: '/budaya' },
    { name: 'Kuliner', href: '/kuliner' },
    { name: 'Wisata', href: '/wisata' },
    { name: 'Peta', href: '/peta' },
    { name: 'Kontak', href: '/kontak' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`navbar ${scrolled || location.pathname !== '/' ? 'scrolled glass' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo">
          <span>Explore</span>Tegal
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.href} 
                  className={`nav-link ${isActive(link.href) ? 'active' : ''}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Weather Widget */}
        <div className="navbar-widget d-none-mobile">
           <WidgetCuaca />
        </div>

        {/* Search Icon */}
        <button className="nav-search-btn d-none-mobile" onClick={onOpenSearch} title="Pencarian Global">
          <Search size={20} />
        </button>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${isOpen ? 'active' : ''}`}>
        <ul className="mobile-nav-list">
          <li className="mobile-nav-item">
            <button className="mobile-nav-link" onClick={() => { onOpenSearch(); setIsOpen(false); }} style={{ background:'transparent', border:'none', color:'var(--color-primary)', textAlign:'left', paddingLeft:0 }}>
              <Search size={18} style={{marginRight: '8px', verticalAlign: 'middle'}}/> Cari Sesuatu...
            </button>
          </li>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link 
                to={link.href} 
                className={`mobile-nav-link ${isActive(link.href) ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navigasi;
