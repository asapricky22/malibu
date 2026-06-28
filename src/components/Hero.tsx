import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, ArrowDown } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

export default function Hero({ onExplore, audioPlaying, onToggleAudio }: HeroProps) {
  // Wave state: 'idle', 'sweeping', 'revealed'
  const [waveState, setWaveState] = useState<'idle' | 'sweeping' | 'revealed'>('idle');
  const [logoRevealed, setLogoRevealed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [videoError, setVideoError] = useState(false);

  // Synchronous State Reference tracking to avoid closures stale state and prevent lags
  const isExpandedRef = useRef(false);
  const scrollLockRef = useRef(false);

  useEffect(() => {
    isExpandedRef.current = isExpanded;
    if (!isExpanded) {
      scrollLockRef.current = false;
    }
  }, [isExpanded]);

  // Handle responsive layout detection
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Monitor scroll/wheel/touch inputs to expand/collapse center section
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const isAtTop = window.scrollY <= 10;

      // 1. At top and not expanded: Scroll down triggers expansion, locks subsequent scrolling immediately
      if (isAtTop && !isExpandedRef.current) {
        if (e.deltaY > 5) {
          if (e.cancelable) e.preventDefault();
          setIsExpanded(true);
          scrollLockRef.current = true;
          
          // Lock scroll for 850ms to allow smooth expansion transition without immediate viewport scroll jump
          setTimeout(() => {
            scrollLockRef.current = false;
          }, 850);
          return;
        }
      }

      // 2. Transitionally locked: Swallow all down-scroll inputs to avoid viewport sliding up/down during active morphing
      if (isAtTop && isExpandedRef.current && scrollLockRef.current) {
        if (e.deltaY > 0) {
          if (e.cancelable) e.preventDefault();
          return;
        }
      }

      // 3. At top and is expanded: Scroll up brings back the collapsed archetypal visual state
      if (isAtTop && isExpandedRef.current && e.deltaY < -5) {
        if (e.cancelable) e.preventDefault();
        setIsExpanded(false);
        return;
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const isAtTop = window.scrollY <= 10;
      const touchCurrentY = e.touches[0].clientY;
      const deltaY = touchStartY - touchCurrentY; // Swipe up (scroll down) is positive

      // 1. At top and not expanded: Swipe up to expand and lock
      if (isAtTop && !isExpandedRef.current) {
        if (deltaY > 15) {
          if (e.cancelable) e.preventDefault();
          setIsExpanded(true);
          scrollLockRef.current = true;
          
          setTimeout(() => {
            scrollLockRef.current = false;
          }, 850);
          return;
        }
      }

      // 2. Transitionally locked on mobile touch gestures
      if (isAtTop && isExpandedRef.current && scrollLockRef.current) {
        if (deltaY > 0) {
          if (e.cancelable) e.preventDefault();
          return;
        }
      }

      // 3. At top and expanded: Swipe down triggers collapse
      if (isAtTop && isExpandedRef.current && deltaY < -15) {
        if (e.cancelable) e.preventDefault();
        setIsExpanded(false);
        return;
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Automatically trigger the cinematic reveal sequence on mount
  useEffect(() => {
    const timer1 = setTimeout(() => {
      setWaveState('sweeping');
    }, 1500);

    const timer2 = setTimeout(() => {
      setLogoRevealed(true);
    }, 2500);

    const timer3 = setTimeout(() => {
      setWaveState('revealed');
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <section 
      id="hero" 
      className="relative w-full min-h-screen overflow-hidden bg-[#F5F2ED] flex items-center justify-center pt-28 pb-16 px-6"
    >
      {/* Background Environmental Layer */}
      <div className="absolute inset-0 z-0 opacity-40 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#DCD6CD] rounded-full blur-[140px] opacity-20"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-[450px] h-[450px] bg-[#C8C2B7] rounded-full blur-[120px] opacity-20"></div>
      </div>

      {/* Main Structural Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Rail: Brand Story */}
        <motion.div 
          animate={{ 
            opacity: isExpanded ? 0 : 1, 
            x: isExpanded ? -30 : 0,
            pointerEvents: isExpanded ? "none" : "auto" 
          }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="hidden lg:flex lg:col-span-3 flex-col justify-end h-[500px] pb-6 text-left"
        >
          <div className="space-y-4 mb-8">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#FF6321] font-bold">Origem Costeira</span>
            <p className="text-xl font-serif italic text-stone-900 leading-relaxed font-semibold">
              Nascida na areia, esculpida pela maré.
            </p>
            <p className="text-xs leading-relaxed text-stone-600 font-light">
              Uma nova era de style urbano e expressão livre do litoral. Cores quentes do luar encontram tecidos pesados em Portugal.
            </p>
          </div>
          <div className="h-[1px] w-full bg-black/10 mb-8" />
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#1A1A1A]/40 font-mono">EST. 2024 • MALIBU STUDIO</div>
        </motion.div>

        {/* Center: The Vision with Rounded Arch Frame that expands smoothly */}
        <div className="col-span-1 lg:col-span-6 flex flex-col items-center justify-center relative">
          
          {/* Spacer layout to maintain grid height when center element goes absolute/fixed size */}
          <div className="w-full max-w-[360px] md:max-w-[400px] aspect-[4/5] opacity-0 pointer-events-none" />

          {/* Representative Sunset Frame with smooth Spring interpolation for zero stutter/lag */}
          <motion.div 
            animate={{
              width: isExpanded 
                ? (isMobile ? "92vw" : "85vw") 
                : (isMobile ? "320px" : "400px"),
              maxWidth: isExpanded 
                ? (isMobile ? "480px" : "1200px") 
                : (isMobile ? "380px" : "400px"),
              height: isExpanded 
                ? (isMobile ? "60vh" : "75vh") 
                : (isMobile ? "400px" : "500px"),
              borderRadius: isExpanded 
                ? "24px" 
                : (isMobile ? "32px" : "180px 180px 24px 24px"),
              zIndex: isExpanded ? 50 : 20,
            }}
            transition={{ type: "spring", stiffness: 90, damping: 20 }}
            className="absolute bg-[#EAE7E2] overflow-hidden border border-black/5 shadow-2xl group cursor-pointer flex items-center justify-center transform -translate-y-1/2"
            style={{ top: "50%" }}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            
            {/* Background Scenic Beach Photo (Always loaded as fallback & base texture) */}
            <motion.img
              src="/src/assets/images/malibu_sunset_beach_1780414213122.png"
              alt="Malibu Sunset Beach"
              animate={{ scale: isExpanded ? 1.05 : 1.01 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full object-cover opacity-90 select-none group-hover:scale-105 transition duration-700"
              referrerPolicy="no-referrer"
            />

            {/* Background Scenic Beach Video (Overlays when successfully loaded) */}
            {!videoError && (
              <video
                src="https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-ocean-near-a-sandy-beach-43062-large.mp4"
                autoPlay
                loop
                muted
                playsInline
                onError={() => setVideoError(true)}
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity select-none pointer-events-none transition duration-700"
              />
            )}

            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#FFEDDF]/10 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

            {/* Center interactive text animations */}
            <div className="absolute inset-0 flex items-center justify-center z-10 p-4">
              <AnimatePresence mode="wait">
                {!logoRevealed ? (
                  <motion.div
                    key="sand-logo"
                    initial={{ opacity: 0, filter: 'blur(10px)' }}
                    animate={{ opacity: 0.9, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, filter: 'blur(8px)', scale: 0.98 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center select-none"
                  >
                    <h1 className="text-4xl xs:text-5xl md:text-6xl font-serif font-black tracking-[0.1em] text-amber-950/45 uppercase">
                      MALIBU
                    </h1>
                    <p className="text-[9px] tracking-[0.25em] text-amber-950/50 uppercase font-mono mt-1">
                      DRAWN IN THE COAST
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="gold-logo"
                    initial={{ opacity: 0, scale: 0.92, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ type: 'spring', stiffness: 70, damping: 15 }}
                    className="flex flex-col items-center select-none"
                  >
                    <h1 className="text-4xl xs:text-6xl md:text-7xl lg:text-8xl font-serif font-black tracking-[0.12em] text-white uppercase mix-blend-lighten drop-shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
                      MALIBU
                    </h1>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Decorative Wave Line SVG */}
            <svg className="absolute bottom-6 left-0 w-full h-16 text-white/30 pointer-events-none" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M0 10 Q 25 20 50 10 T 100 10 L 100 20 L 0 20 Z" fill="currentColor"></path>
            </svg>
          </motion.div>

          {/* Interactive Cinematic Action Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: logoRevealed ? (1 - (isExpanded ? 1 : 0)) : 0, 
              y: isExpanded ? 15 : 0,
              pointerEvents: isExpanded ? "none" : "auto" 
            }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center space-y-4 mt-6 z-25 max-w-sm text-center"
          >
            <p className="text-[11px] sm:text-xs text-stone-600 font-light leading-relaxed px-4 hidden xs:block">
              Funda o streetwear sartorial com as batidas ensolaradas e o lifestyle definitivo do mar.
            </p>
            <button
              onClick={onExplore}
              className="py-2.5 px-6 text-[10px] uppercase tracking-widest font-bold bg-[#1A1A1A] hover:bg-[#FF6321] text-white border border-transparent rounded-full transition-all duration-300 transform hover:scale-[1.05] shadow-[0_4px_20px_rgba(0,0,0,0.1)] cursor-pointer orange-glow"
            >
              Explorar Coleção
            </button>
          </motion.div>

        </div>

        {/* Right Rail: Highlights & Upcoming Promo Cards */}
        <motion.div 
          animate={{ 
            opacity: isExpanded ? 0 : 1, 
            x: isExpanded ? 30 : 0,
            pointerEvents: isExpanded ? "none" : "auto" 
          }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="hidden lg:flex lg:col-span-3 flex-col justify-start h-[500px] gap-8 text-left pt-2"
        >
          
          {/* Highlight 1: The T-Shirt Drop */}
          <motion.div 
            animate={{ y: [0, -6, 0] }}
            transition={{ 
              repeat: Infinity, 
              duration: 5, 
              ease: "easeInOut" 
            }}
            className="space-y-3"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-stone-500">Coleção Em Foco</span>
            <div className="aspect-square bg-white border border-black/5 p-4 rounded-2xl relative overflow-hidden shadow-sm group">
              <div className="w-full h-full bg-stone-50 rounded-xl flex items-center justify-center relative overflow-hidden">
                <img 
                  src="/src/assets/images/malibu_tshirt_detail_1780414231898.png" 
                  alt="Tee highlight" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#FF6321]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-2 left-2 text-[9px] bg-[#FF6321] text-white font-mono px-2 py-0.5 rounded-full uppercase font-bold">Lote Premium</span>
              </div>
              <div className="absolute bottom-3 right-3 text-xs font-bold bg-[#1A1A1A] text-white px-3 py-1 rounded-full shadow">55.00€</div>
            </div>
          </motion.div>

          {/* Highlight 2: Events Upcoming Teaser card */}
          <motion.div 
            animate={{ y: [0, -6, 0] }}
            transition={{ 
              repeat: Infinity, 
              duration: 5, 
              delay: 1.5,
              ease: "easeInOut" 
            }}
            className="bg-[#FF6321] p-5 rounded-2xl text-white shadow-xl relative overflow-hidden group"
          >
            <div className="absolute right-[-20%] bottom-[-20%] w-24 h-24 bg-white/10 rounded-full blur-xl" />
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/80 font-mono">Sunset Session</span>
            <h3 className="mt-1 font-serif text-lg italic font-bold leading-tight group-hover:translate-x-1 transition duration-300">Live Sunset Beat</h3>
            <p className="text-[10px] opacity-90 mt-2 font-mono">24 AUG • SWELL SOUNDS</p>
            <button 
              onClick={() => onExplore()}
              className="mt-3 text-[9px] uppercase tracking-widest font-bold border-b border-white pb-0.5 hover:text-stone-900 hover:border-stone-900 transition block text-left"
            >
              Reservar Bilhete
            </button>
          </motion.div>

        </motion.div>

      </div>

      {/* Floating Audio Controls */}
      <div className="absolute bottom-8 left-6 z-30 flex items-center gap-3">
        <button
          onClick={onToggleAudio}
          className="p-2 bg-white/90 hover:bg-[#FF6321] text-[#1A1A1A] hover:text-white border border-black/5 shadow-sm rounded-full transition duration-300 flex items-center justify-center cursor-pointer"
          title={audioPlaying ? "Mutar Áudio" : "Tocar Trilha Sonora"}
        >
          {audioPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
        <span className="text-[9px] uppercase tracking-[0.25em] text-stone-500 font-mono font-bold hidden sm:inline">
          {audioPlaying ? "MALIBU FM: FM 104.5 SWELL" : "AUDIO SWELL MUTED"}
        </span>
      </div>

      {/* Scroll Down / Expand Indicator */}
      <div 
        className="absolute bottom-8 right-6 z-30 flex flex-col items-center gap-1 cursor-pointer group"
        onClick={() => {
          if (!isExpanded) {
            setIsExpanded(true);
          } else {
            onExplore();
          }
        }}
      >
        <span className="text-[9px] tracking-[0.3em] text-stone-500 font-bold font-mono group-hover:text-[#FF6321] transition duration-300">
          {!isExpanded ? "EXPAND" : "SCROLL"}
        </span>
        <motion.div 
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#FF6321]" />
        </motion.div>
      </div>

      {/* CINEMATIC WAVE ANIMATION OVERLAY (The Sweep) */}
      <AnimatePresence>
        {waveState === 'sweeping' && (
          <motion.div
            initial={{ y: '-100vh', opacity: 0.9 }}
            animate={{ 
              y: '100vh',
              opacity: [0.95, 1, 0.95]
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 2.2, 
              ease: [0.4, 0, 0.2, 1] 
            }}
            className="absolute inset-x-0 w-full z-20 pointer-events-none flex flex-col items-center"
            style={{ height: '350px', top: '-150px' }}
          >
            <div className="w-full h-full relative" style={{ transform: 'rotate(-2deg) scaleX(1.15)' }}>
              <div className="absolute inset-0 bg-gradient-to-b from-[#FF6321]/30 via-[#D2B48C]/40 to-white/70 backdrop-blur-[2px] rounded-[40%] filter blur-[140px]" />
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/95 to-transparent filter blur-[1px] animate-pulse" />
              <div className="absolute bottom-2 left-0 right-0 h-5 bg-white/70 overflow-hidden flex justify-around">
                {Array.from({ length: 15 }).map((_, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-white opacity-40 filter blur-[2px] animate-bounce" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
