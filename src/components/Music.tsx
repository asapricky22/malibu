import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Music4, Youtube, Volume2, VolumeX, ExternalLink, Headphones, Radio } from 'lucide-react';
import { brandAmbientAudio } from '../utils/audio';

const SPOTIFY_TRACK_ID = '11bu6O03dBehX5jVTYk7Qo';
const YOUTUBE_VIDEO_ID = 'BGHfh80pU14';

export default function Music() {
  const [ytMuted, setYtMuted] = useState(true);
  const [ytLoaded, setYtLoaded] = useState(false);
  const [spotifyHovered, setSpotifyHovered] = useState(false);
  const [ytHovered, setYtHovered] = useState(false);
  const [shouldLoadIframes, setShouldLoadIframes] = useState(false);

  useEffect(() => {
    // Delay load heavy embeds by 1.5 seconds to maximize initial LCP/FCP rendering speed
    const timer = setTimeout(() => {
      setShouldLoadIframes(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const ytSrc = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=${ytMuted ? 1 : 0}&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=1&modestbranding=1&rel=0&playsinline=1`;

  const handleToggleMute = () => {
    brandAmbientAudio.playGuitarSwell();
    setYtMuted(prev => !prev);
  };

  return (
    <section id="musica" className="py-28 px-4 sm:px-12 lg:px-24 bg-[#0D0D0D] text-white relative overflow-hidden">

      {/* ── Animated ambient background blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(29,185,84,0.12) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 50, 0], scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 18, ease: 'easeInOut', delay: 4 }}
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,99,33,0.10) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ x: [0, 30, -30, 0], y: [0, -30, 20, 0] }}
          transition={{ repeat: Infinity, duration: 22, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)' }}
        />
        {/* Horizontal scan line */}
        <motion.div
          animate={{ y: ['-100%', '200%'] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'linear', delay: 2 }}
          className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#1DB954]/20 to-transparent"
        />
      </div>

      {/* ── Fine grid overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── Section header ── */}
        <div className="text-center mb-16 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-mono tracking-[0.35em] text-[#FF6321] font-bold block"
          >
            Frequências Sonoras
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-serif font-black italic text-white tracking-tight leading-none uppercase"
          >
            Som &amp; Identidade
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="w-16 h-0.5 bg-gradient-to-r from-[#FF6321] to-[#1DB954] mx-auto mt-3 origin-left"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-stone-400 text-sm font-light max-w-xl mx-auto leading-relaxed mt-2 hidden sm:block"
          >
            A identidade sonora da Foxywear é moldada pela essência e ritmo de Josslyn. Sintetizadores
            envolventes e batidas tropicais ditam a vibração exclusiva da coleção Malibu.
          </motion.p>
        </div>

        {/* ── Two-column cards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* ══════════════════════════════════════
              CARD 1 — SPOTIFY
          ══════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onHoverStart={() => setSpotifyHovered(true)}
            onHoverEnd={() => setSpotifyHovered(false)}
            className="relative group"
          >
            {/* Glow halo */}
            <motion.div
              animate={{ opacity: spotifyHovered ? 1 : 0.4, scale: spotifyHovered ? 1.04 : 1 }}
              transition={{ duration: 0.6 }}
              className="absolute -inset-0.5 rounded-3xl blur-xl"
              style={{ background: 'linear-gradient(135deg, #1DB954 0%, #0a8034 50%, #1DB954 100%)' }}
            />

            {/* Card shell */}
            <div className="relative rounded-3xl overflow-hidden border border-white/8 bg-[#111111] shadow-2xl">

              {/* Card top banner */}
              <div className="relative px-6 pt-6 pb-4 flex items-center justify-between"
                style={{ background: 'linear-gradient(135deg, #111 0%, #0d1f14 100%)' }}>

                {/* Animated equalizer bars (decorative) */}
                <div className="flex items-end gap-0.5 h-8">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [`${8 + (i % 3) * 10}px`, `${20 + (i % 5) * 8}px`, `${8 + (i % 3) * 10}px`] }}
                      transition={{ repeat: Infinity, duration: 0.8 + i * 0.07, ease: 'easeInOut' }}
                      className="w-1 rounded-t-sm"
                      style={{ background: `rgba(29,185,84,${0.3 + (i % 4) * 0.18})` }}
                    />
                  ))}
                </div>

                {/* Badge */}
                <div className="flex items-center gap-2 bg-[#1DB954]/15 border border-[#1DB954]/30 rounded-full px-3 py-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#1DB954] animate-pulse" />
                  <span className="text-[10px] font-mono font-bold text-[#1DB954] uppercase tracking-widest">Ao Vivo</span>
                </div>
              </div>

              {/* Label above embed */}
              <div className="px-6 pb-3 flex items-center gap-2">
                <Headphones className="w-4 h-4 text-[#1DB954]" />
                <span className="text-[11px] font-mono text-stone-400 uppercase tracking-widest font-bold">
                  Clica play para ouvir
                </span>
              </div>

              {/* Spotify iframe */}
              <div className="px-4 pb-4">
                <div className="rounded-2xl overflow-hidden shadow-xl ring-1 ring-white/5">
                  {shouldLoadIframes ? (
                    <iframe
                      title="Spotify – Malibu Sunsets"
                      src={`https://open.spotify.com/embed/track/${SPOTIFY_TRACK_ID}?utm_source=generator&theme=0`}
                      width="100%"
                      height="352"
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      style={{ display: 'block', borderRadius: '16px' }}
                    />
                  ) : (
                    <div className="w-full h-[352px] bg-stone-900/40 rounded-2xl flex flex-col items-center justify-center border border-white/5 animate-pulse gap-3">
                      <Headphones className="w-10 h-10 text-[#1DB954]" />
                      <p className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">Carregando Spotify Player...</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Card footer */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-white/5">
                <div>
                  <p className="text-xs font-bold text-white">Malibu Sunsets</p>
                  <p className="text-[10px] text-stone-500 font-mono">Sunset House Edit · 2026</p>
                </div>
                <a
                  href={`https://open.spotify.com/track/${SPOTIFY_TRACK_ID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => brandAmbientAudio.playGuitarSwell()}
                  className="flex items-center gap-1.5 bg-[#1DB954] hover:bg-[#1ed760] text-black text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer"
                >
                  <Music4 className="w-3.5 h-3.5" />
                  Abrir Spotify
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* ══════════════════════════════════════
              CARD 2 — YOUTUBE
          ══════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            onHoverStart={() => setYtHovered(true)}
            onHoverEnd={() => setYtHovered(false)}
            className="relative group"
          >
            {/* Glow halo */}
            <motion.div
              animate={{ opacity: ytHovered ? 1 : 0.4, scale: ytHovered ? 1.04 : 1 }}
              transition={{ duration: 0.6 }}
              className="absolute -inset-0.5 rounded-3xl blur-xl"
              style={{ background: 'linear-gradient(135deg, #FF6321 0%, #cc2800 50%, #FF6321 100%)' }}
            />

            {/* Card shell */}
            <div className="relative rounded-3xl overflow-hidden border border-white/8 bg-[#111111] shadow-2xl">

              {/* Card top banner */}
              <div className="relative px-6 pt-6 pb-4 flex items-center justify-between"
                style={{ background: 'linear-gradient(135deg, #111 0%, #1a0d08 100%)' }}>

                {/* Waveform decorative */}
                <div className="flex items-center gap-0.5 h-8">
                  {Array.from({ length: 22 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        height: [`${6 + Math.sin(i * 0.8) * 8}px`, `${16 + Math.sin(i * 0.5) * 12}px`, `${6 + Math.sin(i * 0.8) * 8}px`]
                      }}
                      transition={{ repeat: Infinity, duration: 1.2 + i * 0.04, ease: 'easeInOut', delay: i * 0.03 }}
                      className="w-[3px] rounded-full"
                      style={{ background: `rgba(255,99,33,${0.25 + (i % 5) * 0.15})` }}
                    />
                  ))}
                </div>

                {/* Badge */}
                <div className="flex items-center gap-2 bg-[#FF6321]/15 border border-[#FF6321]/30 rounded-full px-3 py-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF6321] animate-pulse" />
                  <span className="text-[10px] font-mono font-bold text-[#FF6321] uppercase tracking-widest">Videoclipe</span>
                </div>
              </div>

              {/* Label above embed */}
              <div className="px-6 pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-[#FF6321]" />
                  <span className="text-[11px] font-mono text-stone-400 uppercase tracking-widest font-bold">
                    Pré-visualização automática
                  </span>
                </div>

                {/* Mute toggle pill — above video */}
                <button
                  onClick={handleToggleMute}
                  title={ytMuted ? 'Ativar som' : 'Silenciar'}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-lg transition-all duration-300 cursor-pointer border ${
                    ytMuted
                      ? 'bg-[#FF6321]/20 border-[#FF6321]/40 text-[#FF6321] hover:bg-[#FF6321]/30'
                      : 'bg-[#1DB954]/20 border-[#1DB954]/40 text-[#1DB954] hover:bg-[#1DB954]/30'
                  }`}
                >
                  {ytMuted
                    ? <><VolumeX className="w-3.5 h-3.5" /> Ativar Som</>
                    : <><Volume2 className="w-3.5 h-3.5" /> Som Ativo</>
                  }
                </button>
              </div>

              {/* YouTube iframe */}
              <div className="px-4 pb-4">
                <div className="relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-white/5 aspect-video bg-stone-900/40">
                  {shouldLoadIframes ? (
                    <>
                      <iframe
                        key={ytMuted ? 'muted' : 'unmuted'}
                        title="YouTube – Malibu Sunsets Videoclipe"
                        src={ytSrc}
                        className="absolute inset-0 w-full h-full"
                        frameBorder="0"
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                        onLoad={() => setYtLoaded(true)}
                      />

                      {/* Loading shimmer */}
                      {!ytLoaded && (
                        <div className="absolute inset-0 bg-stone-900 flex items-center justify-center">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                            className="w-10 h-10 rounded-full border-2 border-[#FF6321] border-t-transparent"
                          />
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center animate-pulse gap-3">
                      <Radio className="w-10 h-10 text-[#FF6321]" />
                      <p className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">Carregando Vídeo...</p>
                    </div>
                  )}

                  {/* Muted watermark overlay */}
                  {ytMuted && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute top-2 left-2 pointer-events-none"
                    >
                      <div className="flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-1 rounded-md border border-white/10">
                        <VolumeX className="w-3 h-3 text-[#FF6321]" />
                        Sem som
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Card footer */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-white/5">
                <div>
                  <p className="text-xs font-bold text-white">Malibu Sunsets</p>
                  <p className="text-[10px] text-stone-500 font-mono">Videoclipe Oficial · Super 8</p>
                </div>
                <a
                  href={`https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => brandAmbientAudio.playGuitarSwell()}
                  className="flex items-center gap-1.5 bg-[#FF6321] hover:bg-[#ff7a45] text-white text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer"
                >
                  <Youtube className="w-3.5 h-3.5" />
                  Ver no YouTube
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>

        </div>

        {/* ── Bottom caption ── */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-stone-600 text-[11px] font-mono text-center italic font-bold mt-12"
        >
          * Usa fones para sentir a espacialização sonora estéreo do{' '}
          <span className="text-[#FF6321]">Sunset House</span>.
        </motion.p>

      </div>
    </section>
  );
}
