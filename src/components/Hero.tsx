import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, ArrowDown } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onNavigate: (sectionId: string) => void;
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

const HERO_SLIDES = [
  {
    src: '/images/hero_camisa_areia.png',
    alt: 'Foxywear Camisa Areia'
  },
  {
    src: '/images/hero_look.jpg',
    alt: 'Foxywear Malibu Look'
  }
];

const PRODUCT_SLIDES = [
  {
    name: 'T-shirt Preto',
    price: '40.00€',
    src: '/images/products/preto.jpeg'
  },
  {
    name: 'T-shirt Branco',
    price: '40.00€',
    src: '/images/products/branco.jpeg'
  },
  {
    name: 'T-shirt Verde',
    price: '40.00€',
    src: '/images/products/verde.jpeg'
  }
];

export default function Hero({ onExplore, onNavigate, audioPlaying, onToggleAudio }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentProductSlide, setCurrentProductSlide] = useState(0);
  const [waveState, setWaveState] = useState<'idle' | 'sweeping' | 'revealed'>('idle');
  const [logoRevealed, setLogoRevealed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Background slideshow interval timer
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(slideTimer);
  }, []);

  // Product card slideshow interval timer
  useEffect(() => {
    const productTimer = setInterval(() => {
      setCurrentProductSlide((prev) => (prev + 1) % PRODUCT_SLIDES.length);
    }, 4000);
    return () => clearInterval(productTimer);
  }, []);

  // Handle responsive layout detection
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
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
      className="relative w-full min-h-screen overflow-hidden bg-black flex items-center justify-center pt-28 pb-16 px-6"
    >
      {/* Background looping slideshow with Ken Burns zoom & crossfade */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={HERO_SLIDES[currentSlide].src}
            src={HERO_SLIDES[currentSlide].src}
            alt={HERO_SLIDES[currentSlide].alt}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.75, scale: 1.12 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{
              opacity: { duration: 1.5, ease: 'easeInOut' },
              scale: { duration: 5.5, ease: 'linear' }
            }}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </AnimatePresence>
        {/* Soft shadow/gradient overlay directly on the background image */}
        <div className="absolute inset-0 bg-black/35 pointer-events-none" />
        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
      </div>

      {/* Main Structural Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
        
        {/* Left Rail: Brand Story */}
        <div className="hidden lg:flex lg:col-span-3 flex-col justify-end h-[500px] pb-6 text-left text-white select-none">
          <div className="space-y-4 mb-8">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#FF6321] font-bold">Origem Costeira</span>
            <p className="text-xl font-serif italic text-white leading-relaxed font-semibold">
              Nascida na areia, esculpida pela maré.
            </p>
            <p className="text-xs leading-relaxed text-stone-300 font-light">
              Uma nova era de style urbano e expressão livre do litoral. Cores quentes do luar encontram tecidos pesados em Portugal.
            </p>
          </div>
          <div className="h-[1px] w-full bg-white/20 mb-8" />
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-mono">EST. 2024 • FOXYWEAR STUDIO</div>
        </div>

        {/* Center: Branding & Explore Button */}
        <div className="col-span-1 lg:col-span-6 flex flex-col items-center justify-center relative text-center">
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
                <h1 className="text-4.5xl xs:text-5xl md:text-6xl font-serif font-black tracking-[0.1em] text-white/40 uppercase">
                  FOXYWEAR
                </h1>
                <p className="text-[9px] tracking-[0.25em] text-white/50 uppercase font-mono mt-1">
                  DRAWN IN THE COAST
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="gold-logo"
                initial={{ opacity: 0, scale: 0.92, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ type: 'spring', stiffness: 70, damping: 15 }}
                className="flex flex-col items-center select-none text-center px-4"
              >
                <h1 className="text-5xl xs:text-7xl md:text-8xl lg:text-9xl font-serif font-black tracking-[0.12em] text-white uppercase mix-blend-lighten drop-shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
                  FOXYWEAR
                </h1>
                <span className="text-xs sm:text-sm font-mono tracking-[0.35em] text-[#FF6321] font-bold uppercase mt-4 drop-shadow-md">
                  — Malibu Edition
                </span>
                
                {/* Mobile Slogan */}
                <p className="text-sm sm:text-base font-serif italic text-white/95 mt-6 max-w-xs drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] font-light leading-relaxed lg:hidden">
                  "Nascida na areia, esculpida pela maré."
                </p>

                <button
                  onClick={onExplore}
                  className="mt-8 py-3 px-8 text-xs uppercase tracking-widest font-bold bg-[#FF6321] hover:bg-[#e04e0e] text-white rounded-full transition-all duration-300 transform hover:scale-[1.05] shadow-[0_4px_20px_rgba(255,99,33,0.35)] cursor-pointer orange-glow"
                >
                  Explorar Coleção
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Rail: Highlights & Upcoming Promo Cards */}
        <div className="hidden lg:flex lg:col-span-3 flex-col justify-start h-[500px] gap-8 text-left pt-2 select-none">
          
          {/* Highlight 1: The T-Shirt Drop Slideshow */}
          <motion.div 
            animate={{ y: [0, -6, 0] }}
            transition={{ 
              repeat: Infinity, 
              duration: 5, 
              ease: "easeInOut" 
            }}
            className="space-y-3"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/70">Coleção Em Foco</span>
            <div className="aspect-square bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl relative overflow-hidden shadow-md group">
              <div className="w-full h-full bg-stone-900/40 rounded-xl flex items-center justify-center relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={PRODUCT_SLIDES[currentProductSlide].src}
                    src={PRODUCT_SLIDES[currentProductSlide].src}
                    alt={PRODUCT_SLIDES[currentProductSlide].name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-[#FF6321]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-2 left-2 text-[9px] bg-[#FF6321] text-white font-mono px-2 py-0.5 rounded-full uppercase font-bold">Lote Premium</span>
              </div>
              <div className="absolute bottom-3 right-3 text-xs font-bold bg-[#1A1A1A] text-white px-3 py-1 rounded-full shadow font-mono">
                {PRODUCT_SLIDES[currentProductSlide].price}
              </div>
            </div>
          </motion.div>

          {/* Highlight 2: Events Upcoming Teaser card (Most Recent Event) */}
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
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/80 font-mono">São Pedro</span>
            <h3 className="mt-1 font-serif text-lg italic font-bold leading-tight group-hover:translate-x-1 transition duration-300">Festa São Pedro 2026</h3>
            <p className="text-[10px] opacity-90 mt-2 font-mono">28 JUNHO • SANTO ANTÃO</p>
            <button 
              onClick={() => onNavigate('eventos')}
              className="mt-3 text-[9px] uppercase tracking-widest font-bold border-b border-white pb-0.5 hover:text-stone-900 hover:border-stone-900 transition block text-left cursor-pointer"
            >
              Reservar Bilhete
            </button>
          </motion.div>

        </div>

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
        <span className="text-[9px] uppercase tracking-[0.25em] text-white/70 font-mono font-bold hidden sm:inline">
          {audioPlaying ? "FOXYWEAR FM: FM 104.5 SWELL" : "AUDIO SWELL MUTED"}
        </span>
      </div>

      {/* Scroll Down Indicator */}
      <div 
        className="absolute bottom-8 right-6 z-30 flex flex-col items-center gap-1 cursor-pointer group select-none"
        onClick={onExplore}
      >
        <span className="text-[9px] tracking-[0.3em] text-white/70 font-bold font-mono group-hover:text-[#FF6321] transition duration-300">
          SCROLL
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
