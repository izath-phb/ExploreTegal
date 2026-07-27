import './BagianBawah.css';
import { MapPin, Mail, Phone, Globe, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const BagianBawah = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-about">
            <Link to="/" className="logo">
              <span>Explore</span>Tegal
            </Link>
            <p className="text-muted mt-4">
              Portal panduan digital pesona Kabupaten Tegal. Mengeksplorasi warisan sejarah, kekayaan budaya, kuliner autentik, 
              serta potensi modern menuju Tegal Smart City.
            </p>
            <div className="social-links mt-4">
              <a href="https://www.facebook.com/PemerintahKabTegal" target="_blank" rel="noopener noreferrer" className="social-icon glass" title="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://x.com/PemkabTegal" target="_blank" rel="noopener noreferrer" className="social-icon glass" title="Twitter / X">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="https://www.youtube.com/user/PemkabTegal" target="_blank" rel="noopener noreferrer" className="social-icon glass" title="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </a>
              <a href="https://surat.tegalkab.go.id/" target="_blank" rel="noopener noreferrer" className="social-icon glass" title="Email/Surat">
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          <div className="footer-links">
            <h3>Navigasi Cepat</h3>
            <ul>
              <li><Link to="/sejarah">Sejarah</Link></li>
              <li><Link to="/budaya">Budaya</Link></li>
              <li><Link to="/kuliner">Kuliner</Link></li>
              <li><Link to="/wisata">Wisata</Link></li>
              <li><Link to="/modern">Potensi PotensiModern</Link></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h3>Kontak & Info</h3>
            <ul>
              <li>
                <MapPin size={18} className="text-primary"/>
                <span>Pusat Pemerintahan, Slawi, Kabupaten Tegal, Jawa Tengah</span>
              </li>
              <li>
                <Mail size={18} className="text-primary"/>
                <span>setda@tegalkab.go.id</span>
              </li>
              <li>
                <Phone size={18} className="text-primary"/>
                <span>(0283) 491764 - 65 | Fax. (0283) 491670</span>
              </li>
            </ul>
          </div>
          
          <div className="footer-map">
            <h3>Peta Lokasi</h3>
            <div className="map-container glass">
              <iframe 
                src="https://maps.google.com/maps?q=Kabupaten%20Tegal&t=&z=10&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
          
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nusantara Digital City - Kabupaten Tegal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default BagianBawah;
