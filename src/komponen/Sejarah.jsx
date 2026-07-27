import historyImg from '../assets/images/history.png';
import { motion } from 'framer-motion';
import './Sejarah.css';

const Sejarah = () => {
  return (
    <section id="history" className="section history">
      <div className="container">
        <div className="history-grid">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="history-content"
          >
            <span className="section-subtitle">Jejak Masa Lalu</span>
            <h2 className="section-title">Sejarah Kabupaten Tegal</h2>
            
            <div className="timeline">
              <motion.div 
                initial={{ opacity: 0, y: 30, rotateX: 45 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="timeline-item"
              >
                <div className="timeline-dot"></div>
                <h3>1500-an: Teteguall</h3>
                <p className="text-muted">
                  Berasal dari nama "Teteguall" (sebutan Tome Pires, pedagang Portugis) atau "Tetegal" yang berarti tanah subur yang menghasilkan tanaman pertanian.
                </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30, rotateX: 45 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="timeline-item"
              >
                <div className="timeline-dot"></div>
                <h3>18 Mei 1601: Berdirinya Tegal</h3>
                <p className="text-muted">
                  Ki Gede Sebayu, bangsawan Majapahit, ditunjuk oleh Panembahan Senopati dari Mataram sebagai Juru Demung pertama, menjadi cikal bakal Kabupaten Tegal.
                </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30, rotateX: 45 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="timeline-item"
              >
                <div className="timeline-dot"></div>
                <h3>Era PotensiModern: Pusat Slawi</h3>
                <p className="text-muted">
                  Pusat pemerintahan dipindahkan ke Slawi seiring berdirinya Kota Tegal. Slawi kini berkembang menjadi pusat ekonomi dan budaya Kabupaten Tegal.
                </p>
              </motion.div>
            </div>
            
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="history-image-wrapper"
          >
            <div className="image-frame">
              <img src={historyImg} alt="Sejarah Tegal" className="history-img" />
              <div className="experience-badge glass">
                <span className="years">400+</span>
                <span className="label">Tahun Sejarah</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Sejarah;
