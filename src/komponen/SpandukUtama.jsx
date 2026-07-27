import { useState, useEffect } from 'react';
import heroImg1 from '../assets/images/hero.png';
import heroImg2 from '../assets/images/guci1.jpg';
import heroImg3 from '../assets/images/wadukcacaban1.jpg';
import heroImg4 from '../assets/images/masjidagung.jpg';
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import './SpandukUtama.css';

const HERO_IMAGES = [heroImg1, heroImg2, heroImg3, heroImg4];

const SpandukUtama = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);

  return (
    <section id="home" className="hero">
      <motion.div className="hero-bg" style={{ y }}>
        <AnimatePresence initial={false}>
          <motion.img 
            key={currentIndex}
            src={HERO_IMAGES[currentIndex]} 
            alt="Pemandangan Tegal" 
            className="hero-img-slide"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        </AnimatePresence>
        <div className="hero-overlay"></div>
      </motion.div>
      
      {/* Manual Slide Controls */}
      <button className="hero-control prev" onClick={prevSlide}>
        <ChevronLeft size={30} />
      </button>
      <button className="hero-control next" onClick={nextSlide}>
        <ChevronRight size={30} />
      </button>

      {/* Slide Indicators */}
      <div className="hero-indicators">
        {HERO_IMAGES.map((_, idx) => (
          <button 
            key={idx} 
            className={`indicator-dot ${idx === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>
      
      <motion.div className="container hero-content" style={{ opacity }}>
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-subtitle"
        >
          The Soul of Java
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero-title"
        >
          Temukan Pesona<br/>Kabupaten Tegal
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="hero-desc"
        >
          Dari jejak sejarah Ki Gede Sebayu hingga kehangatan secangkir Teh Poci, 
          jelajahi keindahan alam, budaya, dan potensi modern "Jepangnya Indonesia".
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hero-actions"
        >
          <Link to="/sejarah" className="btn btn-primary">Mulai Penjelajahan</Link>
          <Link to="/wisata" className="btn btn-outline">Destinasi Populer</Link>
        </motion.div>
      </motion.div>

      <Link to="/sejarah" className="scroll-indicator">
        <span className="scroll-text">Explore</span>
        <ArrowDown className="scroll-icon" size={20} />
      </Link>
    </section>
  );
};

export default SpandukUtama;
