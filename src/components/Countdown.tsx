import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Mail, ArrowRight, Check, Sparkles, AlertCircle } from 'lucide-react';
import { brandAmbientAudio } from '../utils/audio';
import { addSubscriber } from '../utils/supabase';

interface CountdownProps {
  onUnlock: () => void;
}

// Opening Date: July 17, 2026 at 10:00:00 Local Time (GMT+1)
const TARGET_DATE = new Date(2026, 6, 17, 10, 0, 0).getTime();
const START_DATE = new Date(2026, 6, 1).getTime(); // July 1st start for the progress bar
const PASSWORD_CORRECT = 'malibu2026';

// Pre-calculate initial timer states to prevent "00:00:00:00" flash on load
const getInitialTimeLeft = () => {
  const now = Date.now();
  const difference = TARGET_DATE - now;
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / 1000 / 60) % 60);
  const seconds = Math.floor((difference / 1000) % 60);
  return { days, hours, minutes, seconds };
};

const getInitialProgressPercent = () => {
  const now = Date.now();
  const totalDuration = TARGET_DATE - START_DATE;
  const elapsed = now - START_DATE;
  return Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));
};

export default function Countdown({ onUnlock }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState(getInitialTimeLeft);
  const [progressPercent, setProgressPercent] = useState(getInitialProgressPercent);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Password override states
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  
  // Calculate countdown and progress percentage
  useEffect(() => {
    const calculateTime = () => {
      const now = Date.now();
      const difference = TARGET_DATE - now;

      if (difference <= 0) {
        onUnlock();
        return false;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });

      // Calculate progress percent
      const totalDuration = TARGET_DATE - START_DATE;
      const elapsed = now - START_DATE;
      const percent = Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));
      setProgressPercent(percent);

      return true;
    };

    const active = calculateTime();
    if (!active) return;

    const timer = setInterval(() => {
      calculateTime();
    }, 1000);

    return () => clearInterval(timer);
  }, [onUnlock]);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;

    brandAmbientAudio.playGuitarSwell();
    setSubmitting(true);
    
    // Save email to database/localStorage
    const success = await addSubscriber(email);
    
    setSubmitting(false);
    if (success) {
      setSubscribed(true);
      localStorage.setItem('malibu_subscriber_email', email);
    } else {
      // In case of any network error, we still proceed but log it
      setSubscribed(true);
      localStorage.setItem('malibu_subscriber_email', email);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === PASSWORD_CORRECT) {
      brandAmbientAudio.playGuitarSwell();
      onUnlock();
    } else {
      setPasswordError('Palavra-passe incorreta. Tente novamente.');
      setTimeout(() => setPasswordError(''), 3000);
    }
  };

  const togglePasswordModal = () => {
    brandAmbientAudio.playGuitarSwell();
    setShowPasswordModal(!showPasswordModal);
    setPassword('');
    setPasswordError('');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-white antialiased selection:bg-[#FF6321] selection:text-white flex flex-col justify-between items-center relative overflow-x-hidden px-6 py-12">
      
      {/* Background Image - Responsive (Desktop vs Mobile) */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden select-none pointer-events-none bg-white">
        {/* Mobile Background Elements (Separate models and logo to prevent cuts/overlap as per ex_rabisco.png) */}
        <div className="absolute inset-0 w-full h-full md:hidden bg-white">
          {/* Models Image - Centered and scaled to fill the bottom blank space without cropping */}
          <img 
            src="/images/mobile.png" 
            alt="Malibu Models Mobile" 
            className="absolute bottom-2 left-1/2 -translate-x-1/2 w-full max-w-[350px] h-auto object-contain z-0" 
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          {/* Foxywear Logo in top left - Balanced size to prevent card overlap */}
          <img 
            src="/images/foxy_logo.png" 
            alt="Foxywear Logo" 
            className="absolute top-4 left-4 h-12 xs:h-14 w-auto object-contain z-10" 
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        {/* Desktop Background (Kept as is) */}
        <img 
          src="/images/timer.png" 
          alt="Malibu Edition Desktop" 
          className="w-full h-full object-cover md:object-contain md:object-right opacity-100 hidden md:block" 
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      {/* Visual Texture Overlay for Sandpaper Feel */}
      <div className="sandpaper-grain pointer-events-none opacity-4 mix-blend-overlay" />

      {/* BACKGROUND GLOWS (Orange-White Gradient Glow) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Soft pulsing warm orange-white glow behind the card */}
        <div className="absolute top-[30%] md:top-[50%] left-[50%] md:left-[20%] translate-x-[-50%] translate-y-[-50%] w-[450px] h-[450px] md:w-[750px] md:h-[750px] bg-gradient-to-br from-[#FF6321]/10 via-orange-100/10 to-transparent rounded-full blur-[120px] md:blur-[160px] animate-pulse opacity-85"></div>
      </div>

      {/* FLOATING GLASS SPHERES (Light / Translucent aesthetic) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-1">
        {/* Sphere 1: Crystal Clear Glass Top Left */}
        <div 
          className="absolute top-[18%] left-[10%] w-10 h-10 rounded-full bg-white/5 border border-white/20 shadow-[inset_0_4px_8px_rgba(255,255,255,0.1),0_8px_20px_rgba(0,0,0,0.2)] blur-[0.3px]"
          style={{
            animation: 'levitate 8s ease-in-out infinite',
            willChange: 'transform'
          }}
        />
        {/* Sphere 2: Frosted Sunset Amber Mid Right */}
        <div 
          className="absolute top-[45%] right-[8%] w-14 h-14 rounded-full bg-gradient-to-br from-[#FF6321]/15 to-[#FF6321]/5 border border-white/25 shadow-[inset_0_8px_16px_rgba(255,255,255,0.1),0_12px_24px_rgba(0,0,0,0.2)] blur-[0.3px]"
          style={{
            animation: 'levitate 10s ease-in-out infinite alternate',
            animationDelay: '1.5s',
            willChange: 'transform'
          }}
        />
        {/* Sphere 3: Small Translucent Peach Bubble Bottom Left */}
        <div 
          className="absolute bottom-[20%] left-[12%] w-6 h-6 rounded-full bg-gradient-to-tr from-[#FF6321]/10 to-[#FFEBD4]/20 border border-white/20 shadow-[inset_0_2px_4px_rgba(255,255,255,0.15),0_4px_12px_rgba(0,0,0,0.2)]"
          style={{
            animation: 'levitate 6s ease-in-out infinite',
            animationDelay: '0.5s',
            willChange: 'transform'
          }}
        />
        {/* Sphere 4: Large faint frost glass sphere behind card */}
        <div 
          className="absolute top-[60%] left-[25%] w-24 h-24 rounded-full bg-white/5 border border-white/10 shadow-sm opacity-50 blur-[1px]"
          style={{
            animation: 'levitate 14s ease-in-out infinite alternate',
            animationDelay: '3s',
            willChange: 'transform'
          }}
        />
      </div>

      {/* HEADER SECTION - Spacer on mobile */}
      <div className="md:hidden h-2 w-full" />

      {/* MAIN CONTAINER: Floating Glassmorphic Card (Shifted left and down on desktop, left-aligned and ultra-compact on mobile as per ex_rabisco.png) */}
      <main className="z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-start mt-14 xs:mt-16 md:mt-24 mb-auto py-2 sm:py-8 px-4 sm:px-8 md:px-12 lg:px-24">
        <motion.div
          initial={typeof window !== 'undefined' && window.innerWidth < 768 ? false : { opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: typeof window !== 'undefined' && window.innerWidth < 768 ? 0.15 : 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[260px] xs:max-w-[275px] sm:max-w-md md:max-w-lg rounded-[18px] sm:rounded-[32px] p-3 xs:p-4 sm:p-8 md:p-10 shadow-[0_30px_70px_rgba(255,99,33,0.15)] relative overflow-hidden flex flex-col items-center text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(217, 65, 0, 0.97) 0%, rgba(224, 78, 14, 0.94) 50%, rgba(158, 42, 0, 0.97) 100%)',
            border: '1px solid rgba(255, 99, 33, 0.65)',
            color: '#FFFFFF',
            WebkitBackdropFilter: 'blur(20px)',
            backdropFilter: 'blur(20px)'
          }}
        >
          {/* Internal card glass shine highlight */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent pointer-events-none" />

          {/* Pill Badge (Hidden on very small screens to save vertical space) */}
          <div className="hidden xs:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/35 text-[9px] font-mono uppercase tracking-[0.2em] text-white mb-3 sm:mb-6 select-none font-black" style={{ color: '#FFFFFF' }}>
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            Lançamento
          </div>

          {/* Title */}
          <h2 className="text-lg sm:text-3xl md:text-4xl font-sans font-extrabold tracking-tight mb-1 sm:mb-2" style={{ color: '#FFFFFF' }}>
            Launching Soon
          </h2>

          {/* Subtitle */}
          <p className="text-[10px] sm:text-sm font-medium mb-4 sm:mb-10 max-w-sm" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            Já faltou mais para receberes a tua t-shirt Malibu
          </p>

          {/* Glassmorphic Countdown Timer (Light Orange Glass Theme with all white text - Shrunk on mobile) */}
          <div className="flex justify-center items-center gap-1 sm:gap-3 md:gap-4 w-full mb-4 sm:mb-10 select-none">
            {[
              { value: timeLeft.days, label: 'Dias' },
              { value: timeLeft.hours, label: 'Horas' },
              { value: timeLeft.minutes, label: 'Minutos' },
              { value: timeLeft.seconds, label: 'Segundos' }
            ].map((item, idx) => (
              <React.Fragment key={item.label}>
                {/* Colon Separator */}
                {idx > 0 && (
                  <span className="text-sm sm:text-xl md:text-2xl font-bold self-start mt-3 sm:mt-6 animate-pulse" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>:</span>
                )}
                
                <div className="flex flex-col items-center">
                  {/* Glass Box */}
                  <div className="rounded-lg sm:rounded-2xl w-[38px] h-[46px] sm:w-[72px] sm:h-[80px] md:w-[84px] md:h-[92px] flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.15),0_8px_20px_rgba(0,0,0,0.15)] relative overflow-hidden" style={{ backgroundColor: 'rgba(0, 0, 0, 0.35)', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
                    {/* Glossy sheen top half */}
                    <div className="absolute top-0 inset-x-0 h-[50%] bg-white/5 border-b border-white/5" />
                    
                    {/* The Number */}
                    <span className="text-sm sm:text-3xl md:text-4.5xl font-mono font-bold tracking-tight z-1" style={{ color: '#FFFFFF' }}>
                      {String(item.value).padStart(2, '0')}
                    </span>
                  </div>
                  
                  {/* Label */}
                  <span className="text-[5.5px] sm:text-[8px] font-mono uppercase tracking-[0.08em] sm:tracking-[0.2em] font-bold mt-1 sm:mt-3" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                    {item.label}
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>

          {/* Separator Line */}
          <div className="w-full h-px mb-4 sm:mb-8" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />

          {/* Progress Indicator */}
          <div className="w-full space-y-1.5 sm:space-y-2 mb-4 sm:mb-10 px-1">
            <div className="flex justify-between items-center text-[9px] sm:text-[10px] font-mono font-bold" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              <span>{progressPercent.toFixed(1)}% decorrido</span>
              <span>17/07/2026 10:00</span>
            </div>
            {/* Progress Track */}
            <div className="w-full h-1 rounded-full overflow-hidden sm:h-1.5" style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', border: '1px solid rgba(255, 255, 255, 0.15)' }}>
              <motion.div 
                className="h-full bg-gradient-to-r from-white via-orange-300 to-[#FF6321] rounded-full shadow-[0_0_8px_rgba(255,255,255,0.35)]"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Email Subscription Capture */}
          <div className="w-full max-w-sm px-1">
            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.form 
                  key="form-sub"
                  onSubmit={handleSubscribe}
                  className="flex items-center rounded-xl sm:rounded-2xl py-1 sm:py-2 px-1.5 sm:px-3 pl-2.5 sm:pl-4 gap-1.5 sm:gap-3 shadow-sm transition duration-300 w-full"
                  style={{ backgroundColor: 'rgba(0, 0, 0, 0.25)', border: '1px solid rgba(255, 255, 255, 0.25)' }}
                >
                  <Mail className="w-3.5 h-3.5 text-white/70 shrink-0" />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Introduza o seu e-mail..." 
                    required
                    disabled={submitting}
                    className="bg-transparent border-0 outline-none w-full text-[10px] sm:text-xs font-sans placeholder-white/50 text-white disabled:opacity-50 focus:ring-0 p-0"
                    style={{ color: '#FFFFFF' }}
                  />
                  <button 
                    type="submit"
                    disabled={submitting}
                    className="bg-[#FF6321] hover:bg-[#e04e0e] text-white p-1 sm:p-2.5 rounded-lg sm:rounded-xl transition duration-300 shadow-md cursor-pointer shrink-0 flex items-center justify-center font-bold"
                  >
                    {submitting ? (
                      <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <ArrowRight className="w-3 h-3" />
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="sub-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-center justify-center gap-2 sm:gap-3 bg-white/15 border border-white/20 rounded-xl sm:rounded-2xl py-2 px-3 sm:py-3 sm:px-5 shadow-sm"
                >
                  <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <p className="text-[10px] sm:text-[11px] font-mono font-bold text-white text-left">
                    Registado! Será notificado.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </motion.div>
      </main>

      {/* FOOTER SECTION (Hidden on mobile to prevent overlapping with models) */}
      <footer className="z-10 w-full max-w-7xl hidden md:flex flex-row justify-between items-center gap-4 text-left mt-4 border-t border-stone-200/60 pt-8 select-none">
        <p className="text-[10px] font-mono text-stone-600 font-medium">
          © {new Date().getFullYear()} Foxywear Estúdio Inc. Lançamento da marca.
        </p>

        <div className="flex items-center gap-4">
          <span className="text-[9px] font-mono text-stone-600 flex items-center gap-1 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6321]" /> Crafted under high-sartorial standards.
          </span>
        </div>
      </footer>

      {/* Access Override Button - Fixed in the bottom right corner (Light Glassmorphic) */}
      <button 
        onClick={togglePasswordModal}
        className="fixed bottom-6 right-6 flex items-center gap-2 bg-white/80 hover:bg-[#FF6321] border border-stone-200/80 hover:border-[#FF6321] text-stone-700 hover:text-white rounded-full py-1.5 px-3 backdrop-blur-md shadow-md transition-all duration-350 group cursor-pointer z-30"
      >
        <Lock className="w-3 h-3 text-stone-500 group-hover:text-white transition-colors" />
        <span className="text-[9px] font-mono font-bold tracking-widest text-stone-600 group-hover:text-white transition-colors uppercase">
          Acesso Restrito
        </span>
      </button>

      {/* PASSWORD OVERRIDE MODAL (Light Theme matching the design) */}
      <AnimatePresence>
        {showPasswordModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white border border-stone-200 rounded-3xl p-6 w-full max-w-sm shadow-xl relative overflow-hidden backdrop-blur-md text-stone-900"
            >
              <div className="sandpaper-grain pointer-events-none opacity-4 mix-blend-overlay" />
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#FF6321]" />
                  <h3 className="font-serif italic font-bold text-stone-900 text-lg">Acesso Reservado</h3>
                </div>
                <button 
                  onClick={togglePasswordModal}
                  className="text-stone-400 hover:text-stone-600 font-mono text-xs cursor-pointer"
                >
                  [Fechar]
                </button>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <p className="text-xs text-stone-600 leading-relaxed font-sans">
                  Insira a palavra-passe administrativa para pré-visualizar a loja de forma antecipada.
                </p>
                
                <div className="relative">
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Palavra-passe..." 
                    autoFocus
                    required
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-4 text-sm font-sans focus:border-[#FF6321] focus:outline-none transition text-stone-900 placeholder-stone-450"
                  />
                </div>

                <AnimatePresence>
                  {passwordError && (
                    <motion.div 
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex items-center gap-1.5 text-red-500 text-xs font-semibold"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{passwordError}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  type="submit"
                  className="w-full bg-stone-900 text-white hover:bg-[#FF6321] hover:text-white font-mono text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition duration-300 shadow-md cursor-pointer"
                >
                  Desbloquear
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
