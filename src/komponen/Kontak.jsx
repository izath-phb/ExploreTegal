import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Send, ChevronDown, ChevronUp } from 'lucide-react';
import './Kontak.css';

const Kontak = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulasi pengiriman data
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', message: '' });
  };

  const faqs = [
    { q: "Kapan waktu terbaik mengunjungi Pemandian Air Panas Guci?", a: "Waktu terbaik adalah pagi hari atau menjelang sore saat udara dingin, sehingga sensasi air panas alami sangat terasa." },
    { q: "Apakah ada transportasi umum yang terintegrasi ke objek wisata?", a: "Ya, Pemerintah Kabupaten Tegal telah mengintegrasikan jalur Angkutan Kota (Angkot) dan bus pariwisata khusus untuk menuju Guci dan Waduk Cacaban." },
    { q: "Di mana saya bisa membeli suvenir khas Tegal (Teh Poci/Batik)?", a: "Poci tanah liat dan batik khas Tegal bisa ditemukan dengan mudah di Pasar Tradisional Slawi, MC (Mutiara Cahaya), serta pusat oleh-oleh di sepanjang jalur utama pantura." },
    { q: "Bagaimana cara mengakses layanan publik online Pemkab Tegal?", a: "Layanan administrasi dan perizinan terpadu dapat diakses melalui portal Smart City Tegal atau aplikasi LaporBupati yang tersedia di PlayStore." },
  ];

  return (
    <section className="section kontak-page">
      <div className="container">
        <motion.div 
          className="text-center mb-5" 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
        >
          <span className="section-subtitle">Layanan Informasi Terpadu</span>
          <h2 className="section-title">Hubungi Kami & FAQ</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Punya pertanyaan seputar pariwisata atau layanan Kabupaten Tegal? Sampaikan langsung melalui formulir di bawah ini.
          </p>
        </motion.div>

        <div className="kontak-grid">
          {/* Formulir Kontak */}
          <motion.div 
            className="kontak-form glass" 
            initial={{ opacity: 0, x: -50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
          >
            <h3>Buku Tamu / Pengaduan</h3>
            {submitted ? (
              <div className="success-msg">
                <strong>Pesan Anda Berhasil Dikirim!</strong>
                <p>Terima kasih atas masukan dan pertanyaan Anda. Tim kami akan segera menindaklanjutinya.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Nama Lengkap</label>
                  <input type="text" required placeholder="Masukkan nama Anda" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Alamat Email</label>
                  <input type="email" required placeholder="email@contoh.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Pesan / Pertanyaan</label>
                  <textarea rows="5" required placeholder="Tuliskan pesan Anda di sini..." value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
                </div>
                <button type="submit" className="btn btn-primary form-submit"><Send size={18}/> Kirim Pesan</button>
              </form>
            )}
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div 
            className="faq-section" 
            initial={{ opacity: 0, x: 50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
          >
            <h3>Tanya Jawab (FAQ)</h3>
            <div className="accordion">
              {faqs.map((faq, idx) => (
                <div className={`accordion-item ${openFaq === idx ? 'active' : ''}`} key={idx}>
                  <div className="accordion-header" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                    <h4>{faq.q}</h4>
                    {openFaq === idx ? <ChevronUp size={20} className="text-primary"/> : <ChevronDown size={20}/>}
                  </div>
                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }} 
                        animate={{ height: 'auto', opacity: 1 }} 
                        exit={{ height: 0, opacity: 0 }} 
                        className="accordion-body"
                      >
                        <p>{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Kontak;
