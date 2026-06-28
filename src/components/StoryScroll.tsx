import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, ZoomIn } from 'lucide-react';
import { brandAmbientAudio } from '../utils/audio';

interface LookItem {
  id: number;
  title: string;
  image: string;
  subtitle: string;
}

const STEPS: LookItem[] = [
  {
    id: 1,
    title: "Malibu Collection",
    image: "/src/assets/images/brand/image00001.jpg",
    subtitle: "COLEÇÃO 01 • OFF-WHITE"
  },
  {
    id: 2,
    title: "Detalhe de Corte",
    image: "/src/assets/images/brand/image00002.jpg",
    subtitle: "280G ALGODÃO ORGÂNICO"
  },
  {
    id: 3,
    title: "Sunset Orange",
    image: "/src/assets/images/brand/image00003.jpg",
    subtitle: "EDIÇÃO LIMITADA LARANJA"
  },
  {
    id: 4,
    title: "Boxy Relaxed Fit",
    image: "/src/assets/images/brand/image00004.jpg",
    subtitle: "MODELAGEM STREETWEAR"
  },
  {
    id: 5,
    title: "Midnight Black",
    image: "/src/assets/images/brand/image00026.jpeg",
    subtitle: "EDIÇÃO NOTURNA PREMIUM"
  }
];

export default function StoryScroll() {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  // Triple the array elements to ensure seamless infinite looping even on extra wide displays
  const duplicatedSteps = [...STEPS, ...STEPS, ...STEPS];

  const handleCardClick = (img: string) => {
    brandAmbientAudio.playGuitarSwell();
    setZoomedImage(img);
  };

  return (
    <section 
      id="sobre" 
      className="relative w-full py-16 sm:py-24 flex flex-col justify-between overflow-hidden select-none bg-gradient-to-br from-[#FFFBF7] via-[#FFF5EC] to-[#FFEDE0] text-[#1A1A1A]"
    >
      {/* CSS Styles for the infinite marquee animation and stardust animation */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          gap: 24px;
          animation: marquee 35s linear infinite;
        @keyframes floatUp {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 0.4;
          }
          90% {
            opacity: 0.4;
          }
          100% {
            transform: translateY(-105vh) scale(0.8);
            opacity: 0;
          }
        }
      `}</style>

      {/* Background Soft Orange-White Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,99,33,0.02)_0%,transparent_80%)] pointer-events-none z-0" />

      {/* Floating Stardust Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-30">
        {Array.from({ length: 25 }).map((_, i) => {
          const size = Math.random() * 1.5 + 1;
          const duration = Math.random() * 15 + 10;
          const delay = Math.random() * -20;
          const left = Math.random() * 100;
          return (
            <div
              key={i}
              className="absolute bg-[#FF6321]/30 rounded-full"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${left}%`,
                bottom: '-5%',
                animation: `floatUp ${duration}s linear infinite`,
                animationDelay: `${delay}s`,
              }}
            />
          );
        })}
      </div>

      {/* HEADER HUD */}
      <div className="w-full px-6 sm:px-12 pb-8 hidden sm:flex items-center justify-between z-10 pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF6321]/60 animate-pulse" />
          <span className="text-[10px] font-mono tracking-[0.25em] text-[#1A1A1A] uppercase font-black">MALIBU COLLECTION</span>
        </div>
        <div className="text-[10px] font-mono tracking-widest text-[#1A1A1A]/50">
          STREETWEAR LOOKBOOK
        </div>
      </div>

      {/* INTRO TITLE BLOCK */}
      <div className="text-center px-6 mb-12 z-10">
        <span className="inline-block text-[#FF6321] font-mono text-[10px] uppercase tracking-[0.3em] font-bold mb-2">
          Lookbook • Estética em Movimento
        </span>
        <h3 className="text-2xl sm:text-5xl font-serif font-black italic uppercase text-[#1A1A1A] leading-tight">
          Estúdio de Moda
        </h3>
        <p className="text-stone-500 text-xs sm:text-sm font-light mt-3 max-w-md mx-auto leading-relaxed hidden sm:block">
          Explore a harmonia visual da Malibu T-shirt sob a luz quente do fim de tarde e as sombras do anoitecer costeiro.
        </p>
      </div>

      {/* INFINITE MARQUEE CAROUSEL CONTAINER */}
      <div className="marquee-container relative w-full overflow-hidden py-4 z-10 cursor-pointer">
        {/* Left and Right blur fading masks for premium editorial design */}
        <div className="absolute top-0 left-0 h-full w-12 sm:w-32 bg-gradient-to-r from-[#FFFBF7] to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 right-0 h-full w-12 sm:w-32 bg-gradient-to-l from-[#FFEDE0] to-transparent z-20 pointer-events-none" />

        <div className="marquee-track">
          {duplicatedSteps.map((step, idx) => (
            <div
              key={`${step.id}-${idx}`}
              onClick={() => handleCardClick(step.image)}
              className="w-[240px] h-[340px] sm:w-[320px] sm:h-[450px] flex-shrink-0 relative rounded-2xl overflow-hidden border border-black/5 bg-stone-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
            >
              <img
                src={step.image}
                alt={step.title}
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-all duration-700 select-none"
                draggable="false"
              />
              
              {/* Bottom gradient overlay overlaying text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              {/* Zoom-in indicator icon on hover */}
              <div className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-4 h-4" />
              </div>

              {/* Text metadata at the bottom */}
              <div className="absolute bottom-5 left-5 right-5 text-left text-white">
                <span className="block text-[8px] font-mono uppercase tracking-[0.2em] text-[#FFB080] mb-1">
                  {step.subtitle}
                </span>
                <span className="text-sm font-serif font-black italic uppercase tracking-wider block">
                  {step.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER HUD */}
      <div className="w-full px-6 sm:px-12 pt-8 hidden sm:flex items-center justify-between z-10 text-[9px] font-mono uppercase text-[#1A1A1A]/60 bg-transparent border-t border-[#1A1A1A]/10 mt-8">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#FF6321]" />
          <span>ROLO AUTOMÁTICO ATIVO</span>
        </div>
        <div className="tracking-wider">
          CLIQUE PARA AMPLIAR
        </div>
      </div>

      {/* LIGHTBOX ZOOM MODAL */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center p-6 cursor-zoom-out"
            onClick={() => setZoomedImage(null)}
          >
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              src={zoomedImage}
              alt="Malibu Zoom"
              className="max-w-full max-h-[88vh] object-contain rounded-xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <button
              className="absolute top-5 right-5 p-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white transition cursor-pointer"
              onClick={() => setZoomedImage(null)}
            >
              <X className="w-5 h-5" />
            </button>
            <span className="absolute bottom-6 text-white/60 text-[10px] font-mono uppercase tracking-widest">
              Clique para fechar
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
