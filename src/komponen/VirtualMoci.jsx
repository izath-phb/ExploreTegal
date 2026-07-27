import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Coffee } from 'lucide-react';
import './VirtualMoci.css';

const VirtualMoci = () => {
  const [isPouring, setIsPouring] = useState(false);
  const [fillLevel, setFillLevel] = useState(0); // 0 to 100
  const [showFact, setShowFact] = useState(false);
  const pourTimerRef = useRef(null);

  const startPouring = () => {
    if (fillLevel >= 100) return; // Already full
    setIsPouring(true);
    
    // Increase fill level slowly
    pourTimerRef.current = setInterval(() => {
      setFillLevel((prev) => {
        if (prev >= 100) {
          stopPouring();
          setShowFact(true);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  const stopPouring = () => {
    setIsPouring(false);
    if (pourTimerRef.current) {
      clearInterval(pourTimerRef.current);
    }
  };

  const resetMoci = () => {
    setFillLevel(0);
    setShowFact(false);
  };

  return (
    <div className="virtual-moci-section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-subtitle">Pengalaman Interaktif</span>
        <h3 className="section-title" style={{ fontSize: '2rem' }}>Tradisi Moci</h3>
        <p className="text-muted">
          Minum teh dalam poci tanah liat adalah budaya khas masyarakat Tegal. 
          Tekan dan tahan tombol di bawah untuk menyeduh tehmu sendiri!
        </p>
      </motion.div>

      <div className="moci-container">
        {/* Pot */}
        <div className={`moci-pot ${isPouring ? 'pouring' : ''}`}>
          <div className="moci-spout"></div>
        </div>
        
        {/* Stream */}
        <div className="tea-pour-stream"></div>
        
        {/* Cup */}
        <div className="moci-cup">
          <div className="tea-liquid" style={{ height: `${fillLevel}%` }}></div>
        </div>
        
        {/* Steam */}
        <div className={`steam ${fillLevel > 50 ? 'active' : ''}`}></div>
        <div className={`steam ${fillLevel > 50 ? 'active' : ''}`}></div>
        <div className={`steam ${fillLevel > 50 ? 'active' : ''}`}></div>

        <div className="moci-action-btn">
          {fillLevel >= 100 ? (
            <button className="btn btn-outline" onClick={resetMoci}>
              Minum & Seduh Lagi
            </button>
          ) : (
            <button 
              className="btn btn-primary" 
              onMouseDown={startPouring}
              onMouseUp={stopPouring}
              onMouseLeave={stopPouring}
              onTouchStart={startPouring}
              onTouchEnd={stopPouring}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Coffee size={20} />
              Tahan untuk Menuang
            </button>
          )}
        </div>
      </div>

      {showFact && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="moci-fact"
        >
          <h4>Nasgitel! (Panas, Legi, Kentel)</h4>
          <p>
            Teh poci khas Tegal memiliki rasa sepet dan manis yang pas berkat gula batu, 
            serta aroma wangi bunga melati yang kental. Poci tanah liat tidak pernah dicuci bersih bagian dalamnya agar 
            sisa kerak teh menambah cita rasa pada seduhan berikutnya!
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default VirtualMoci;
