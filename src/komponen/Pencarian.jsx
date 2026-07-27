import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Pencarian.css';

const Pencarian = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const pages = [
    { name: "Sejarah Ki Gede Sebayu", path: "/sejarah", scrollId: "history" },
    { name: "Wisata Guci", path: "/wisata", scrollId: "tourism" },
    { name: "Waduk Cacaban", path: "/wisata", scrollId: "tourism" },
    { name: "Tari Topeng Endel", path: "/budaya", scrollId: "culture" },
    { name: "Sate Kambing Muda", path: "/kuliner", scrollId: "culinary" },
    { name: 'Teh Poci', path: "/budaya", scrollId: "culture" },
    { name: 'Potensi Modern (Smart City)', path: "/", scrollId: "potensi" },
    { name: 'Peta Interaktif Tegal', path: "/peta", scrollId: "" },
    { name: "Kontak & FAQ", path: "/kontak", scrollId: "" },
  ];

  const results = pages.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (res) => {
    navigate(res.path, { state: { scrollTo: res.scrollId } });
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="search-overlay"
          onClick={onClose}
        >
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="search-modal glass"
            onClick={e => e.stopPropagation()}
          >
            <div className="search-header">
              <Search className="search-icon" size={20} />
              <input 
                autoFocus
                type="text" 
                placeholder="Cari wisata, budaya, atau kuliner..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button onClick={onClose} className="close-search"><X size={20}/></button>
            </div>
            
            {query && (
              <div className="search-results">
                {results.length > 0 ? (
                  results.map((res, idx) => (
                    <div key={idx} className="search-item" onClick={() => handleSelect(res)}>
                      {res.name}
                    </div>
                  ))
                ) : (
                  <div className="search-empty">Pencarian tidak ditemukan.</div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Pencarian;
