import SpandukUtama from './SpandukUtama';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Compass, Coffee, Landmark, Map } from 'lucide-react';
import PotensiModern from './PotensiModern';
import './Beranda.css';

const Beranda = () => {
  const highlights = [
    { title: "Sejarah", desc: "Menelusuri jejak Ki Gede Sebayu & asal-usul Tegal.", icon: <Landmark size={32} />, link: "/sejarah" },
    { title: "Budaya", desc: "Tari Topeng Endel, Tradisi Moci & Ruwat Bumi.", icon: <Compass size={32} />, link: "/budaya" },
    { title: "Kuliner", desc: "Sate Kambing Muda legendaris & Gurihnya Sauto.", icon: <Coffee size={32} />, link: "/kuliner" },
    { title: "Wisata", desc: "Eksplorasi Pemandian Air Panas Guci hingga Waduk Cacaban.", icon: <Map size={32} />, link: "/wisata" },
  ];

  return (
    <div className="home-page">
      <SpandukUtama />
      
      {/* Jelajahi Tegal Section */}
      <section className="section highlights-section">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <span className="section-subtitle">Mulai Petualanganmu</span>
            <h2 className="section-title">Jelajahi Pesona Tegal</h2>
            <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Kabupaten Tegal menyimpan segudang potensi wisata alam, kekayaan budaya, hingga cita rasa kuliner autentik yang tak terlupakan. 
              Temukan semuanya di sini.
            </p>
          </motion.div>
          
          <div className="highlights-grid">
            {highlights.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                style={{ height: '100%' }}
              >
                <Link to={item.link} className="highlight-card glass">
                  <div className="highlight-icon text-primary">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p className="text-muted">{item.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistik & Fakta Singkat */}
      <section className="section stats-section">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-5"
          >
            <h2 className="section-title">Sekilas Tegal</h2>
          </motion.div>

          <div className="stats-grid">
            <motion.div 
              className="stat-box"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-primary">18</h3>
              <p>Kecamatan</p>
            </motion.div>
            
            <motion.div 
              className="stat-box"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-primary">281</h3>
              <p>Desa</p>
            </motion.div>
            
            <motion.div 
              className="stat-box"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-primary">400+</h3>
              <p>Tahun Sejarah</p>
            </motion.div>

            <motion.div 
              className="stat-box"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <h3 className="text-primary">2</h3>
              <p>Julukan Kota (Jepangnya Indonesia & Kota Teh)</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Potensi Modern Section */}
      <PotensiModern />
    </div>
  );
};

export default Beranda;
