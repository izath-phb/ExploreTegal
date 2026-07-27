import { useState, useRef, useEffect } from 'react';
import { Music, SkipForward } from 'lucide-react';
import './PemutarMusik.css';

const TRACKS = [
  { id: 1, title: 'Gamelan Ambient', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Acoustic Melody', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Traditional Beat', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' }
];

const PemutarMusik = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioRef = useRef(null);

  // When track changes, if it was playing, play the new one
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    // Stop current
    audio.pause();
    
    if (isPlaying) {
      audio.load();
      audio.play().catch(e => console.error("Audio play failed:", e));
    }
  }, [currentTrackIndex]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(e => {
          console.error("Audio play failed:", e);
          alert("Gagal memutar audio. Pastikan koneksi internet stabil.");
          setIsPlaying(false);
        });
    }
  };

  const nextTrack = (e) => {
    e.stopPropagation(); // prevent togglePlay
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <div 
      className={`music-player-widget ${isPlaying ? 'playing' : ''}`} 
      onClick={togglePlay}
      title={isPlaying ? "Jeda Musik" : "Putar Musik Tegal"}
    >
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        loop 
        preload="auto"
      />
      
      <div className={`disc-icon ${isPlaying ? 'playing' : ''}`}>
        {!isPlaying && <Music size={14} color="#D4AF37" style={{ zIndex: 2 }} />}
      </div>
      
      <div className="music-info">
        <span className="music-title">{currentTrack.title}</span>
        <span className="music-subtitle">{isPlaying ? 'Sedang diputar...' : 'Klik untuk memutar'}</span>
      </div>
      
      <div className={`equalizer ${isPlaying ? 'playing' : ''}`}>
        <div className="eq-bar"></div>
        <div className="eq-bar"></div>
        <div className="eq-bar"></div>
        <div className="eq-bar"></div>
        <div className="eq-bar"></div>
      </div>

      <button className="skip-btn" onClick={nextTrack} title="Lagu Berikutnya">
        <SkipForward size={16} />
      </button>
    </div>
  );
};

export default PemutarMusik;
