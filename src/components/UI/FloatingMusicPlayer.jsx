import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { universeConfig } from '../../config/universeConfig';

export default function FloatingMusicPlayer({ notify }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
      notify?.(`Playing ${universeConfig.music.title}`, '🎵');
    } catch {
      notify?.('Tap again to play birthday chimes!', '🎶');
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <aside className="music-widget" aria-label="Birthday music player">
      <audio
        ref={audioRef}
        src={universeConfig.music.audioSrc}
        loop
        preload="none"
        onEnded={() => setIsPlaying(false)}
      />

      <button
        type="button"
        className="music-round-btn"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Pause size={17} /> : <Play size={17} style={{ marginLeft: 2 }} />}
      </button>

      <div className="music-meta" style={{ lineHeight: 1.24, paddingRight: 4 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: '0.84rem',
            color: 'var(--text-main)',
          }}
        >
          <Music size={13} color="#be3477" />
          <span>{universeConfig.music.title}</span>
        </div>
        <div
          style={{
            fontSize: '0.72rem',
            fontWeight: 600,
            color: isPlaying ? '#be3477' : 'var(--text-muted)',
          }}
        >
          {isPlaying ? 'Now Playing ✨' : 'Paused · Tap play'}
        </div>
      </div>

      <button
        type="button"
        className="music-icon-btn"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>

      <input
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={isMuted ? 0 : volume}
        onChange={(e) => {
          const nextVol = parseFloat(e.target.value);
          setVolume(nextVol);
          if (nextVol > 0 && isMuted) setIsMuted(false);
        }}
        className="music-volume-slider"
        aria-label="Music volume"
      />
    </aside>
  );
}
