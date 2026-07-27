import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, MapPin, Star } from 'lucide-react';
import './Kuliner.css';

import culinaryImg from '../assets/images/culinary.png';
import sautoImg from '../assets/images/sauto.png';
import kupatImg from '../assets/images/kupat.png';
import tahuImg from '../assets/images/tahu.png';
import ponggolImg from '../assets/images/ponggol.png';

const Kuliner = () => {
  const foods = [
    { 
      name: "Sate Kambing Muda", 
      subtitle: "Legendaris & Empuk",
      desc: "Sate kambing muda Tegal yang terkenal dengan dagingnya yang sangat empuk dan bumbu kecap khas.",
      img: culinaryImg 
    },
    { 
      name: "Sauto Tegal", 
      subtitle: "Soto Khas Tegal",
      desc: "Soto dengan bumbu tauco khas yang gurih, disajikan dengan suwiran ayam atau daging, dan tauge segar.",
      img: sautoImg 
    },
    { 
      name: "Kupat Glabed", 
      subtitle: "Gurih & Kental",
      desc: "Ketupat dengan kuah kuning kental yang kaya rempah, disajikan bersama sate kerang dan kerupuk mie kuning.",
      img: kupatImg 
    },
    { 
      name: "Tahu Aci", 
      subtitle: "Camilan Favorit",
      desc: "Tahu kuning khas Tegal yang ditempel adonan aci (tapioka) berbumbu, digoreng garing, lezat dinikmati hangat.",
      img: tahuImg 
    },
    { 
      name: "Sega Ponggol", 
      subtitle: "Sarapan Tradisional",
      desc: "Nasi putih yang dibungkus daun pisang dengan lauk utama sambal goreng tempe yang pedas manis.",
      img: ponggolImg 
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResto, setShowResto] = useState(false);

  const restos = [
    { name: "Sate Kambing Batibul Bang Awi", rating: "4.8", desc: "Sate kambing muda di bawah lima bulan yang sangat empuk.", loc: "Jl. MT Haryono, Tegal" },
    { name: "Sauto Sedap Malam", rating: "4.6", desc: "Soto legendaris dengan kuah tauco yang khas sejak 1970an.", loc: "Jl. Raya Talang, Tegal" },
    { name: "Kupat Glabed Ibu Warni", rating: "4.5", desc: "Kupat glabed autentik dengan sate blengong yang nikmat.", loc: "Alun-alun Kota Tegal" },
    { name: "Pondok Makan Tahu Aci", rating: "4.7", desc: "Pusat oleh-oleh tahu aci yang digoreng dadakan, selalu ramai.", loc: "Jl. AR. Hakim, Tegal" }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % foods.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + foods.length) % foods.length);
  };

  return (
    <section id="culinary" className="section culinary">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-subtitle">Cita Rasa Autentik</span>
          <h2 className="section-title">Kuliner Khas Tegal</h2>
          <p className="text-muted" style={{ maxWidth: '700px', margin: '0 auto' }}>
            Jelajahi kelezatan kuliner Tegal yang kaya akan rempah dan bumbu khas. 
            Geser untuk melihat berbagai hidangan menggugah selera!
          </p>
        </div>

        <div className="culinary-carousel-container">
          <div className="culinary-carousel">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="culinary-carousel-slide"
              >
                <div className="culinary-slide-content">
                  <div className="culinary-image-wrapper">
                    <img src={foods[currentIndex].img} alt={foods[currentIndex].name} className="culinary-main-img" />
                    <div className="dish-name glass">
                      <h3>{foods[currentIndex].name}</h3>
                      <p className="text-primary">{foods[currentIndex].subtitle}</p>
                    </div>
                  </div>
                  <div className="culinary-info-card glass">
                    <h4>Tentang Hidangan Ini</h4>
                    <p>{foods[currentIndex].desc}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            <button className="carousel-control prev glass" onClick={prevSlide}>
              <ChevronLeft size={24} />
            </button>
            <button className="carousel-control next glass" onClick={nextSlide}>
              <ChevronRight size={24} />
            </button>
          </div>
          
          <div className="carousel-indicators">
            {foods.map((_, index) => (
              <button 
                key={index} 
                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
        
        <div className="text-center" style={{ marginTop: '3rem' }}>
          <button className="btn btn-primary" onClick={(e) => { e.preventDefault(); setShowResto(true); }}>
            Lihat Rekomendasi Resto
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showResto && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="resto-modal-overlay"
            onClick={() => setShowResto(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="resto-modal-content glass"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setShowResto(false)}>
                <X size={24} />
              </button>
              
              <h3 className="modal-title">Rekomendasi Resto Tegal</h3>
              <p className="modal-subtitle">Tempat terbaik untuk mencicipi kuliner khas</p>
              
              <div className="resto-list">
                {restos.map((resto, idx) => (
                  <div key={idx} className="resto-item">
                    <div className="resto-header">
                      <h4>{resto.name}</h4>
                      <div className="resto-rating">
                        <Star size={16} className="star-icon" fill="currentColor" />
                        <span>{resto.rating}</span>
                      </div>
                    </div>
                    <p className="resto-desc">{resto.desc}</p>
                    <div className="resto-loc">
                      <MapPin size={14} />
                      <span>{resto.loc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Kuliner;
