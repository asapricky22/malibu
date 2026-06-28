import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music4, Film, Disc, ChevronRight, Eye, Sparkles, Heart, Shuffle, Repeat, Youtube } from 'lucide-react';
import { Track } from '../types';
import { brandAmbientAudio } from '../utils/audio';

const RELEASES: Track[] = [
  {
    id: "trk-01",
    title: "Malibu Sunsets (Sunset House Edit)",
    duration: "4:32",
    album: "Malibu Coast EP",
    year: "2026",
    coverUrl: "/src/assets/images/malibu_sunset_beach_1780414213122.png"
  },
  {
    id: "trk-02",
    title: "T-Shirt Warmth (Deep Chill Mix)",
    duration: "5:10",
    album: "Sartorial Soundscapes",
    year: "2026",
    coverUrl: "/src/assets/images/malibu_tshirt_detail_1780414231898.png"
  },
  {
    id: "trk-03",
    title: "Brise de Comporta (Acoustic Organic)",
    duration: "3:55",
    album: "Malibu Coast EP",
    year: "2026",
    coverUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "trk-04",
    title: "Midnight Cliffs (Late Night Club Edit)",
    duration: "6:22",
    album: "Malibu Coast EP",
    year: "2026",
    coverUrl: "/src/assets/images/malibu_stage_event_1780414265295.png"
  }
];

const VIDEO_LYRICS = [
  "O sol despede-se no mar calmo de Malibu...",
  "O vento sopra em Comporta, sinto a brisa sussurrar...",
  "A derme sente a trama fina de algodão do luar...",
  " graves limpos em house analógico, prontos a ecoar...",
  "Rituais de areia molhada, sob o brilho solar."
];

export default function Music() {
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(35); // Initial visual slider percentage
  const [volume, setVolume] = useState(0.8);
  const [eqBars, setEqBars] = useState<number[]>(Array.from({ length: 18 }).map(() => 4 + Math.random() * 24));
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [activeLyricIdx, setActiveLyricIdx] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [likedTracks, setLikedTracks] = useState<string[]>([]);

  const handleToggleLikeTrack = (id: string) => {
    brandAmbientAudio.playGuitarSwell();
    setLikedTracks(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);
  };

  const formatSimulatedTime = (progressPercent: number, totalDurationStr: string) => {
    const [m, s] = totalDurationStr.split(':').map(Number);
    const totalSec = m * 60 + s;
    const currentSec = Math.round((progressPercent / 100) * totalSec);
    const curM = Math.floor(currentSec / 60);
    const curS = currentSec % 60;
    return `${curM}:${curS.toString().padStart(2, '0')}`;
  };

  const activeTrack = RELEASES[activeTrackIdx];

  // Visual Equalizer generator effect loops
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setEqBars(Array.from({ length: 18 }).map(() => 4 + Math.random() * 32));
        // Slowly advance simulated progress
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.3));
      }, 100);
    } else {
      setEqBars(Array.from({ length: 18 }).map(() => 4));
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Video lyric subtitle syncer
  useEffect(() => {
    let lyricInterval: any;
    if (isVideoPlaying) {
      lyricInterval = setInterval(() => {
        setActiveLyricIdx((prev) => (prev + 1) % VIDEO_LYRICS.length);
      }, 3500);
    }
    return () => clearInterval(lyricInterval);
  }, [isVideoPlaying]);

  const handlePlayPause = () => {
    brandAmbientAudio.playGuitarSwell();
    // Toggle state and communicate with standard audio engine
    const audioState = brandAmbientAudio.toggle();
    setIsPlaying(audioState);
  };

  const handleNextTrack = () => {
    brandAmbientAudio.playGuitarSwell();
    setActiveTrackIdx((prev) => (prev + 1) % RELEASES.length);
    setProgress(0);
  };

  const handlePrevTrack = () => {
    brandAmbientAudio.playGuitarSwell();
    setActiveTrackIdx((prev) => (prev - 1 + RELEASES.length) % RELEASES.length);
    setProgress(0);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    brandAmbientAudio.setVolume(val);
  };

  const handlePlayVideoClip = () => {
    brandAmbientAudio.playGuitarSwell();
    setIsVideoPlaying(true);
    setActiveLyricIdx(0);
  };  return (
    <section id="musica" className="py-24 px-4 sm:px-12 lg:px-24 bg-[#F5F2ED] border-b border-black/5 text-[#1A1A1A] relative overflow-hidden">
      
      {/* Background pattern */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-[#F5F2ED] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* LEFT COLUMN: Modern Grid Player (7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="text-left space-y-2">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#FF6321] font-bold block">Frequências Sonoras</span>
            <h2 className="text-2xl sm:text-5xl font-serif font-black italic text-[#1A1A1A] tracking-tight leading-none uppercase">
              Som &amp; Identidade
            </h2>
            <div className="w-12 h-0.5 bg-[#FF6321] mt-2" />
          </div>

          <p className="text-stone-650 text-sm font-light max-w-xl leading-relaxed text-left hidden sm:block">
            A música do Malibu serve como espinha dorsal da marca. Sintetizadores nostálgicos e baterias orgânicas ditam o ritmo da coleção, trazendo acordes ensolarados e a serenidade do fim de tarde.
          </p>

          {/* SATE-OF-THE-ART SOUND PLAYER CONTAINER - SPOTIFY LAYOUT */}
          <div className="space-y-6">
            <div className="bg-gradient-to-b from-[#242424] to-[#121212] text-white p-5 sm:p-6 rounded-2xl shadow-2xl relative select-none w-full max-w-sm mx-auto border border-white/5">
              
              {/* Card Header: Playlist context */}
              <div className="flex justify-between items-center mb-4 text-[9px] font-mono tracking-widest text-stone-400 font-bold">
                <span className="uppercase">TOCANDO DE: RÁDIO MALIBU</span>
                <Sparkles className="w-3.5 h-3.5 text-[#1DB954]" />
              </div>

              {/* Cover Art - Square crop with high shadows */}
              <div className="aspect-square w-full rounded-xl overflow-hidden shadow-2xl mb-5 relative group">
                <img
                  src={activeTrack.coverUrl}
                  alt={activeTrack.title}
                  className="w-full h-full object-cover select-none"
                  draggable="false"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
                
                {/* Embedded dynamic green visualizer bars on top of cover art */}
                {isPlaying && (
                  <div className="absolute bottom-3 right-3 flex items-end gap-0.5 h-6 bg-black/45 px-2 py-1.5 rounded-md backdrop-blur-sm overflow-hidden">
                    {eqBars.slice(0, 5).map((h, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [`${h/2.5}px`, `${h/1.5}px`, `${h/2.5}px`] }}
                        transition={{ repeat: Infinity, duration: 0.6 + i * 0.1, ease: "easeInOut" }}
                        className="w-1 bg-[#1DB954] rounded-t-sm"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Title & Artist & Heart toggle */}
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="min-w-0 text-left">
                  <h4 className="text-base font-bold truncate text-white uppercase tracking-tight font-sans">
                    {activeTrack.title}
                  </h4>
                  <p className="text-xs text-stone-400 font-mono mt-0.5 truncate">
                    Malibu • {activeTrack.album}
                  </p>
                </div>
                <button
                  onClick={() => handleToggleLikeTrack(activeTrack.id)}
                  className={`p-1.5 transition cursor-pointer hover:scale-105 ${
                    likedTracks.includes(activeTrack.id) ? 'text-[#1DB954]' : 'text-stone-400 hover:text-white'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${likedTracks.includes(activeTrack.id) ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Timeline Progress Slider */}
              <div className="space-y-1 mb-4">
                <div 
                  className="relative w-full h-1 bg-white/10 hover:bg-white/20 rounded-full overflow-hidden cursor-pointer" 
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickPos = (e.clientX - rect.left) / rect.width;
                    setProgress(clickPos * 100);
                  }}
                >
                  <div className="h-full bg-[#1DB954]" style={{ width: `${progress}%` }} />
                </div>

                <div className="flex items-center justify-between text-[9px] font-mono text-stone-450 font-bold">
                  <span>{formatSimulatedTime(progress, activeTrack.duration)}</span>
                  <span>{activeTrack.duration}</span>
                </div>
              </div>

              {/* Control Hub buttons */}
              <div className="flex items-center justify-between gap-4 px-2">
                <button
                  onClick={() => { brandAmbientAudio.playGuitarSwell(); setIsShuffle(!isShuffle); }}
                  className={`p-1 transition cursor-pointer ${isShuffle ? 'text-[#1DB954]' : 'text-stone-400 hover:text-white'}`}
                  title="Ordem aleatória"
                >
                  <Shuffle className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-5">
                  <button
                    onClick={handlePrevTrack}
                    className="p-1 hover:text-white text-stone-300 transition cursor-pointer"
                    title="Anterior"
                  >
                    <SkipBack className="h-5 w-5 fill-current" />
                  </button>
                  
                  <button
                    onClick={handlePlayPause}
                    className="p-3 bg-white text-black hover:scale-105 rounded-full transition cursor-pointer shadow active:scale-95 flex items-center justify-center w-12 h-12 orange-glow"
                    title={isPlaying ? "Pausar" : "Tocar"}
                  >
                    {isPlaying ? <Pause className="h-5 w-5 text-black fill-current" /> : <Play className="h-5 w-5 ml-0.5 text-black fill-current" />}
                  </button>

                  <button
                    onClick={handleNextTrack}
                    className="p-1 hover:text-white text-stone-300 transition cursor-pointer"
                    title="Próxima"
                  >
                    <SkipForward className="h-5 w-5 fill-current" />
                  </button>
                </div>

                <button
                  onClick={() => { brandAmbientAudio.playGuitarSwell(); setIsRepeat(!isRepeat); }}
                  className={`p-1 transition cursor-pointer ${isRepeat ? 'text-[#1DB954]' : 'text-stone-400 hover:text-white'}`}
                  title="Repetir faixa"
                >
                  <Repeat className="w-4 h-4" />
                </button>
              </div>

              {/* Volume controller inside card footer */}
              <div className="flex items-center gap-2 px-2 pt-4 border-t border-white/5 mt-4 text-stone-500">
                <Volume2 className="h-3.5 w-3.5" />
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#1DB954]"
                />
                <span className="text-[8px] font-mono w-6 text-right font-bold">{Math.round(volume * 100)}%</span>
              </div>

            </div>

            {/* Custom YouTube and Spotify Streaming Buttons */}
            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto pt-2">
              <a
                href="https://spotify.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => brandAmbientAudio.playGuitarSwell()}
                className="py-3 px-4 bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold rounded-full transition duration-300 flex items-center justify-center gap-2 shadow-lg text-[10px] sm:text-xs uppercase tracking-wider cursor-pointer"
                title="Ouvir no Spotify"
              >
                <Music4 className="w-4 h-4 fill-current" /> Spotify
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => brandAmbientAudio.playGuitarSwell()}
                className="py-3 px-4 bg-red-650 hover:bg-red-600 text-white font-bold rounded-full transition duration-300 flex items-center justify-center gap-2 shadow-lg text-[10px] sm:text-xs uppercase tracking-wider cursor-pointer"
                title="Assistir no YouTube"
              >
                <Youtube className="w-4 h-4" /> YouTube
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Video & Videoclipe Releases (5 columns) */}
        <div className="lg:col-span-5 space-y-6 self-stretch flex flex-col justify-between text-left">
          
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.2em] font-mono text-[#FF6321] font-bold block uppercase">LANÇAMENTO AUDIOVISUAL</span>
            <h3 className="text-lg sm:text-2xl font-serif font-black italic text-[#1A1A1A] uppercase tracking-tight">
              Videoclipe: Malibu Sunsets
            </h3>
            <p className="text-stone-650 text-xs font-light leading-relaxed hidden sm:block">
              Assista ao videoclipe oficial gravado em formato vintage analógico Super 8, capturando a essência bruta do fim de tarde, estradas litorâneas e o minimalismo sábio da modelagem t-shirt.
            </p>
          </div>

          {/* Interactive Cinema Box preview screen with full subtitle synced rendering */}
          <div className="relative rounded-2xl overflow-hidden border border-black/5 bg-[#EAE7E2] aspect-[16/9] shadow-inner group grow flex items-center justify-center my-4 min-h-[220px]">
            {!isVideoPlaying ? (
              <>
                <img
                  src="/src/assets/images/malibu_sunset_beach_1780414213122.png"
                  alt="Video thumbnail"
                  className="absolute inset-0 w-full h-full object-cover opacity-50 transition duration-700 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />
                {/* Vignette */}
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-[#1A1A1A]/20 transition duration-500" />
                
                <div className="relative flex flex-col items-center space-y-4 z-10">
                  <button
                    onClick={handlePlayVideoClip}
                    className="p-5 bg-[#FF6321] hover:bg-[#e04e0e] text-white rounded-full transition-all duration-300 transform scale-100 group-hover:scale-[1.08] cursor-pointer shadow-md orange-glow"
                  >
                    <Play className="h-6 w-6 ml-0.5 text-white" />
                  </button>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white bg-[#1A1A1A]/85 font-bold py-1 px-3 border border-black/5 rounded">
                    Assistir Videoclipe (Simulado)
                  </span>
                </div>
              </>
            ) : (
              /* ACTIVE VIDEO SIMULATOR LOOP (with dynamic synced narrative subtitles!) */
              <div className="absolute inset-0 bg-[#1A1A1A] flex flex-col justify-between p-6 rounded-2xl">
                
                {/* Floating Cinema indicators */}
                <div className="flex items-center justify-between text-[9px] font-mono text-stone-400">
                  <span className="flex items-center gap-1 font-bold">
                    <span className="w-2 h-2 rounded-full bg-red-650 animate-pulse" /> REC NOW // SUPER 8 VIBE
                  </span>
                  <button
                    onClick={() => { brandAmbientAudio.playGuitarSwell(); setIsVideoPlaying(false); }}
                    className="text-stone-300 hover:text-white uppercase hover:underline cursor-pointer font-bold"
                  >
                    Parar
                  </button>
                </div>

                {/* Looping graphic layout frame based on dynamic cover scaling in background */}
                <div className="absolute inset-0 -z-10 bg-radial-gradient from-stone-900 to-black select-none pointer-events-none rounded-2xl">
                  <motion.img
                    src="/src/assets/images/malibu_sunset_beach_1780414213122.png"
                    alt="Video backdrop loop"
                    animate={{ scale: [1.02, 1.08, 1.02], opacity: [0.65, 0.45, 0.65] }}
                    transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Simulated Screen scanning line and noise filter */}
                <div className="absolute inset-0 pointer-events-none bg-scanlines mix-blend-overlay opacity-15" />

                {/* ACTIVE NARRATIVE SUBTITLES (Syncs automatic lines) */}
                <div className="text-center space-y-2 mt-auto mb-4 relative z-10 px-4">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeLyricIdx}
                      initial={{ opacity: 0, y: 10, filter: "blur(2px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -10, filter: "blur(2px)" }}
                      transition={{ duration: 0.8 }}
                      className="text-sm sm:text-base font-serif font-black italic text-white drop-shadow"
                    >
                      "{VIDEO_LYRICS[activeLyricIdx]}"
                    </motion.p>
                  </AnimatePresence>
                  
                  <div className="flex justify-center gap-1">
                    {VIDEO_LYRICS.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1.5 rounded transition-all duration-500 ${
                          activeLyricIdx === i ? 'w-6 bg-[#FF6321]' : 'w-1.5 bg-stone-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Splicing overlay specs */}
                <div className="text-right text-[8px] font-mono text-stone-550 font-bold">
                  <span>SCENE 04 / TC 09:21 // FRAME RENDER 24FPS</span>
                </div>

              </div>
            )}
          </div>

          <p className="text-stone-500 text-[11px] font-mono text-center italic font-bold hidden sm:block">
            * Conecte fones para sentir a espacialização sonora estéreo do Sunset House.
          </p>
        </div>

      </div>

    </section>
  );
}
