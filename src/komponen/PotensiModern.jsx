import { motion } from 'framer-motion';
import { Cpu, Briefcase, TrendingUp, MonitorSmartphone, Tractor, Settings, GraduationCap } from 'lucide-react';
import './PotensiModern.css';

const PotensiModern = () => {
  const highlights = [
    { title: "Smart Governance", desc: "Implementasi SPBE dengan aplikasi terintegrasi untuk layanan publik yang cepat, transparan, dan efisien.", icon: <MonitorSmartphone size={32}/> },
    { title: "Jepangnya Indonesia", desc: "Sentra industri logam yang berkembang pesat dengan pemanfaatan teknologi modern untuk produksi dan pemasaran.", icon: <Settings size={32}/> },
    { title: "UMKM Go Digital", desc: "Transformasi ekonomi digital bagi UMKM lokal melalui e-Katalog, QRIS, dan platform e-commerce.", icon: <TrendingUp size={32}/> },
  ];

  const details = [
    { 
      title: "1. Modernisasi Sektor Pertanian", 
      icon: <Tractor size={40} className="text-primary"/>,
      text: "Kabupaten Tegal mendorong kemajuan sektor pertanian melalui smart farming dan mekanisasi untuk meningkatkan hasil panen dan efisiensi. Tercatat sekitar 47,30% petani di Kabupaten Tegal telah beralih menggunakan alat mesin pertanian (alsintan) modern seperti traktor dan combine harvester. Pemerintah juga mempercepat digitalisasi pertanian dengan uji coba penggunaan drone untuk penyemprotan tanaman." 
    },
    { 
      title: "2. Transformasi Industri Logam", 
      icon: <Briefcase size={40} className="text-primary"/>,
      text: "Kecamatan Adiwerna dan Talang dikenal sebagai pusat industri logam yang sangat melegenda, dan kini bertransformasi ke era modern. Pelaku usaha didorong untuk mengadopsi teknologi desain (CAD) dan mesin CNC guna menghasilkan produk presisi tinggi. Adopsi platform digital dan e-commerce membantu produk logam menembus pasar nasional dan rantai pasok industri besar." 
    },
    { 
      title: "3. Implementasi Smart City", 
      icon: <Cpu size={40} className="text-primary"/>,
      text: "Pemerintah daerah telah menyusun masterplan pengembangan Kabupaten Tegal menjadi smart city. Pemanfaatan Teknologi Informasi (TI) digunakan untuk menyederhanakan perizinan, administrasi kependudukan, dan transparansi pelayanan. Serta revitalisasi infrastruktur berbasis teknologi dan pemanfaatan data digital untuk kebijakan publik." 
    },
    { 
      title: "4. Peningkatan Kapasitas SDM", 
      icon: <GraduationCap size={40} className="text-primary"/>,
      text: "Pemerintah secara konsisten mendorong literasi digital bagi warganya. Program ini mempersiapkan tenaga kerja lokal agar mampu bersaing di era ekonomi digital dan menyerap peluang di kawasan industri modern secara optimal." 
    }
  ];

  return (
    <section id="modern" className="section modern-section">
      <div className="container">
        <motion.div 
          className="text-center mb-5" 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
        >
          <span className="section-subtitle">Tegal di Era Industri 4.0</span>
          <h2 className="section-title">Smart City & Potensi Modern</h2>
          <p className="text-muted" style={{ maxWidth: '800px', margin: '0 auto' }}>
            Kabupaten Tegal terus bertransformasi mengadopsi teknologi digital dalam tata kelola pemerintahan, ekonomi, dan industri. Mewujudkan visi daerah yang cerdas dan inovatif di era industri 4.0.
          </p>
        </motion.div>

        {/* 3 Highlights */}
        <div className="modern-highlights mb-5">
          {highlights.map((item, idx) => (
            <motion.div 
              key={idx} 
              className="modern-card glass"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="modern-icon text-primary">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Detailed Info */}
        <div className="modern-details">
          <motion.div 
            className="details-intro mb-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p>
              Kabupaten Tegal berkembang pesat sebagai pusat inovasi dan ekonomi modern di Jawa Tengah. Transformasi digital dan mekanisasi kini menjadi penggerak utama di berbagai sektor unggulan, sekaligus memperkuat posisinya sebagai kota pintar (<i>smart city</i>).
            </p>
          </motion.div>

          <div className="details-grid">
            {details.map((item, idx) => (
              <motion.div 
                key={idx} 
                className="detail-item"
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="detail-icon-wrapper glass">
                  {item.icon}
                </div>
                <div className="detail-content">
                  <h4>{item.title}</h4>
                  <p className="text-muted">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PotensiModern;
