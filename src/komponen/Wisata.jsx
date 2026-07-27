import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import './Wisata.css';
import guciImg from '../assets/images/guci1.jpg';
import cacabanImg from '../assets/images/wadukcacaban1.jpg';
import purwahambaImg from '../assets/images/purwahambaindah.jpg';

const Wisata = () => {
  const [selectedPlace, setSelectedPlace] = useState(null);

  const places = [
    {
      name: "Pemandian Air Panas Guci",
      desc: "Berada di lereng Gunung Slamet, menawarkan pemandian air panas alami dengan udara sejuk.",
      longDesc: "Terletak di ketinggian 1.050 meter di atas permukaan laut, Guci menyajikan panorama alam yang sangat indah. Air panas alami di Guci dipercaya memiliki khasiat menyembuhkan berbagai penyakit kulit dan reumatik. Kawasan ini telah dikembangkan dengan berbagai fasilitas dari penginapan hingga waterboom.",
      img: guciImg
    },
    {
      name: "Waduk Cacaban",
      desc: "Waduk asri dengan panorama savana dan perbukitan, cocok untuk bersantai dan memancing.",
      longDesc: "Diresmikan oleh Presiden Soekarno pada tahun 1952, Waduk Cacaban adalah salah satu bendungan tertua di Indonesia. Menyuguhkan panorama perbukitan yang hijau bak savana dan area yang luas untuk wisata air, fotografi, serta memancing ikan air tawar yang melimpah.",
      img: cacabanImg
    },
    {
      name: "Pantai Purwahamba Indah",
      desc: "Destinasi pantai utara Jawa yang rindang dengan fasilitas rekreasi keluarga yang lengkap.",
      longDesc: "Sering disingkat 'Purin', pantai ini merupakan favorit keluarga. Dilengkapi taman rindang, arena bermain anak, kolam renang air tawar, hingga gazebo di sepanjang bibir pantai. Menjadi spot yang sempurna untuk menikmati sunset di pesisir utara Kabupaten Tegal.",
      img: purwahambaImg
    }
  ];

  return (
    <section id="tourism" className="section tourism">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-5"
        >
          <span className="section-subtitle">Pesona Alam</span>
          <h2 className="section-title">Destinasi Wisata Unggulan</h2>
        </motion.div>
        
        <div className="tourism-grid">
          {places.map((place, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="tourism-card glass"
              onClick={() => setSelectedPlace(place)}
            >
              <div className="card-img-wrapper">
                <img src={place.img} alt={place.name} />
              </div>
              <div className="card-content">
                <h3>{place.name}</h3>
                <p className="text-muted">{place.desc}</p>
                <button className="explore-btn text-primary">Lihat Detail <span>&rarr;</span></button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedPlace && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setSelectedPlace(null)}
          >
            <motion.div 
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="lightbox-content glass"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setSelectedPlace(null)}>
                <X size={24} />
              </button>
              <img src={selectedPlace.img} alt={selectedPlace.name} className="lightbox-img" />
              <div className="lightbox-info">
                <h3>{selectedPlace.name}</h3>
                <p>{selectedPlace.longDesc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Wisata;
