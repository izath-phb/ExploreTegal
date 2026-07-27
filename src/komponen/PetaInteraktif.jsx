import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './PetaInteraktif.css';
import L from 'leaflet';

// Fix for default Leaflet marker icons in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const PetaInteraktif = () => {
  // Koordinat Kabupaten Tegal (Slawi)
  const centerPosition = [-7.0252, 109.1171];
  
  const locations = [
    {
      name: "Pusat Pemerintahan Slawi",
      pos: [-6.9806, 109.1360],
      desc: "Pusat administrasi Kabupaten Tegal."
    },
    {
      name: "Pemandian Air Panas Guci",
      pos: [-7.2119, 109.1678],
      desc: "Wisata andalan Tegal, sumber air panas alami."
    },
    {
      name: "Waduk Cacaban",
      pos: [-7.0396, 109.2133],
      desc: "Bendungan asri peninggalan Belanda, wisata alam memukau."
    },
    {
      name: "Pantai Purwahamba Indah",
      pos: [-6.8660, 109.2081],
      desc: "Pantai utara Jawa yang rindang dan tenang."
    },
    {
      name: "Danau Beko Margasari",
      pos: [-7.1009, 108.9950],
      desc: "Bekas tambang batu kapur eksotis."
    }
  ];

  return (
    <section className="section interactive-map-section">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-subtitle">Panduan Digital</span>
          <h2 className="section-title">Peta Wisata Kabupaten Tegal</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Temukan lokasi destinasi wisata unggulan dan titik-titik penting di seluruh Kabupaten Tegal melalui peta interaktif kami.
          </p>
        </div>

        <div className="map-wrapper glass">
          <MapContainer center={centerPosition} zoom={10} scrollWheelZoom={false} className="leaflet-map">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {locations.map((loc, idx) => (
              <Marker key={idx} position={loc.pos}>
                <Popup>
                  <strong>{loc.name}</strong><br />
                  {loc.desc}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  );
};

export default PetaInteraktif;
