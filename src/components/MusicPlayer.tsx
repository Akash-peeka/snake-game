import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Radio } from 'lucide-react';

const TRACKS = [
  { id: 1, title: "CORRUPT_SECTOR_01.WAV", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "GLITCH_PROTOCOL.MP3", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "NULL_POINTER_EX.OGG", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(err => {
        console.error("Autoplay prevented:", err);
        setIsPlaying(false);
      });
    }
  }, [currentTrackIndex]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.error("Playback error:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="w-full max-w-md p-6 bg-dark border-glitch flex flex-col items-center gap-4 font-sys">
      <div className="flex items-center gap-4 w-full border-b border-cyan pb-4">
        <div className={`p-2 bg-magenta text-dark ${isPlaying ? 'animate-pulse' : ''}`}>
          <Radio className="w-8 h-8" />
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="text-xs text-cyan uppercase tracking-widest mb-1">AUDIO_STREAM // {isPlaying ? 'ACTIVE' : 'IDLE'}</p>
          <div className="whitespace-nowrap overflow-hidden relative bg-cyan/10 p-1">
            <p className={`text-magenta font-pixel text-lg ${isPlaying ? 'glitch-text' : ''}`} data-text={currentTrack.title}>
              {currentTrack.title}
            </p>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <div className="flex items-center justify-between w-full mt-2">
        <div className="flex items-center gap-2">
          <button onClick={prevTrack} className="p-2 bg-dark border border-cyan text-cyan hover:bg-cyan hover:text-dark transition-none">
            <SkipBack className="w-5 h-5" />
          </button>
          
          <button 
            onClick={togglePlay} 
            className="p-3 bg-magenta text-dark hover:bg-white transition-none flex items-center justify-center border-2 border-transparent hover:border-cyan"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current translate-x-0.5" />
            )}
          </button>
          
          <button onClick={nextTrack} className="p-2 bg-dark border border-cyan text-cyan hover:bg-cyan hover:text-dark transition-none">
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-2 border border-magenta p-2 bg-magenta/5">
          <button onClick={() => setIsMuted(!isMuted)} className="text-magenta hover:text-white transition-none">
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-20 h-1 bg-dark border border-cyan appearance-none cursor-pointer"
            style={{ accentColor: '#00ffff' }}
          />
        </div>
      </div>
    </div>
  );
}
