import cultureImg from '../assets/images/culture.png';
import './Budaya.css';
import { Coffee, Users, Music } from 'lucide-react';
import VirtualMoci from './VirtualMoci';

const Budaya = () => {
  const traditions = [
    {
      icon: <Coffee size={24} className="text-primary" />,
      title: "Tradisi Moci",
      desc: "Budaya menikmati teh poci dengan poci tanah liat dan gula batu, melambangkan kebersamaan dan filosofi hidup warga Tegal."
    },
    {
      icon: <Music size={24} className="text-primary" />,
      title: "Tari Topeng Endel",
      desc: "Tarian ikonik Tegal dengan gerakan lincah dan ekspresif. Sering ditampilkan untuk menyambut tamu kehormatan daerah."
    },
    {
      icon: <Users size={24} className="text-primary" />,
      title: "Ruwat Bumi",
      desc: "Upacara tradisional wujud syukur atas hasil bumi, dilaksanakan setiap bulan Suro, seperti di kawasan wisata Guci."
    }
  ];

  return (
    <section id="culture" className="section culture">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-subtitle">Warisan Leluhur</span>
          <h2 className="section-title">Budaya & Tradisi</h2>
        </div>
        
        <div className="culture-grid">
          <div className="culture-image glass">
            <img src={cultureImg} alt="Budaya Tari Topeng Tegal" />
            <div className="culture-caption">
              <h3>Tari Topeng Endel</h3>
              <p>Simbol kelincahan dan keindahan budaya Tegal.</p>
            </div>
          </div>
          
          <div className="culture-list">
            {traditions.map((item, index) => (
              <div className="culture-card glass" key={index}>
                <div className="icon-wrapper">
                  {item.icon}
                </div>
                <div className="card-content">
                  <h3>{item.title}</h3>
                  <p className="text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <VirtualMoci />
      </div>
    </section>
  );
};

export default Budaya;
