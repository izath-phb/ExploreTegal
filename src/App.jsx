import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navigasi from './komponen/Navigasi';
import SpandukUtama from './komponen/SpandukUtama';
import Sejarah from './komponen/Sejarah';
import Budaya from './komponen/Budaya';
import Kuliner from './komponen/Kuliner';
import Wisata from './komponen/Wisata';
import PetaInteraktif from './komponen/PetaInteraktif';
import Kontak from './komponen/Kontak';
import BagianBawah from './komponen/BagianBawah';
import KursorKustom from './komponen/KursorKustom';
import TombolMelayang from './komponen/TombolMelayang';
import Pencarian from './komponen/Pencarian';
import HalamanAnimasi from './komponen/HalamanAnimasi';
import PemutarMusik from './komponen/PemutarMusik';
import { AnimatePresence } from 'framer-motion';
import Beranda from './komponen/Beranda';
import './index.css';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  // Scroll to top or specific section when changing routes
  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      setTimeout(() => {
        const element = document.getElementById(location.state.scrollTo);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 600); // Wait for page transition
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.state]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <KursorKustom />
      <TombolMelayang />
      <PemutarMusik />
      <Pencarian isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <Navigasi scrolled={scrolled} onOpenSearch={() => setIsSearchOpen(true)} />
      <main className="main-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HalamanAnimasi><Beranda /></HalamanAnimasi>} />
            <Route path="/sejarah" element={<HalamanAnimasi><Sejarah /></HalamanAnimasi>} />
            <Route path="/budaya" element={<HalamanAnimasi><Budaya /></HalamanAnimasi>} />
            <Route path="/kuliner" element={<HalamanAnimasi><Kuliner /></HalamanAnimasi>} />
            <Route path="/wisata" element={<HalamanAnimasi><Wisata /></HalamanAnimasi>} />
            <Route path="/peta" element={<HalamanAnimasi><PetaInteraktif /></HalamanAnimasi>} />
            <Route path="/kontak" element={<HalamanAnimasi><Kontak /></HalamanAnimasi>} />
          </Routes>
        </AnimatePresence>
      </main>
      <BagianBawah />
    </>
  );
}

export default App;
