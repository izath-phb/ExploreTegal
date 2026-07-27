import { useState, useEffect } from 'react';
import { Cloud, CloudRain, Sun, Loader2 } from 'lucide-react';
import './WidgetCuaca.css';

const WidgetCuaca = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Koordinat Tegal: -7.0252, 109.1171
    const fetchWeather = async () => {
      try {
        const response = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=-7.0252&longitude=109.1171&current_weather=true'
        );
        const data = await response.json();
        setWeather(data.current_weather);
        setLoading(false);
      } catch (error) {
        console.error("Gagal mengambil data cuaca:", error);
        setLoading(false);
      }
    };

    fetchWeather();
    
    // Refresh weather every 30 minutes
    const interval = setInterval(fetchWeather, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="weather-widget glass">
        <Loader2 className="spinner text-primary" size={16} />
      </div>
    );
  }

  if (!weather) return null;

  const temp = Math.round(weather.temperature);
  const code = weather.weathercode;
  
  let Icon = Sun;
  let condition = "Cerah";

  // WMO Weather interpretation codes
  if (code >= 1 && code <= 3) {
    Icon = Cloud;
    condition = "Berawan";
  } else if (code >= 51) {
    Icon = CloudRain;
    condition = "Hujan";
  }

  return (
    <div className="weather-widget glass" title={`Cuaca di Tegal: ${condition}`}>
      <Icon size={16} className="weather-icon text-primary" />
      <span className="weather-temp">{temp}°C</span>
      <span className="weather-loc">Tegal</span>
    </div>
  );
};

export default WidgetCuaca;
