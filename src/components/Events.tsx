import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Ticket, Check, ArrowRight, User, AlertCircle, Sparkles, X, ChevronRight, Bell } from 'lucide-react';
import { TourEvent } from '../types';
import { brandAmbientAudio } from '../utils/audio';
import { fetchEventsFromSupabase, resolveImageUrl } from '../utils/supabase';

type ExtendedEvent = TourEvent & { isPast?: boolean; isComingSoon?: boolean };

const TOUR_DATES: ExtendedEvent[] = [
  {
    id: "evt-01",
    title: "Agenda Junho 2026",
    location: "Santo Antão · Paris · CVMA",
    venue: "Múltiplos locais",
    date: "06 – 28 Junho, 2026",
    time: "Várias sessões",
    status: 'sold-out',
    price: 0,
    banner: "/images/event_1.jpg",
    isPast: true,
  },
  {
    id: "evt-02",
    title: "I Love Soncent — In Paris",
    location: "Champigny, Paris, França",
    venue: "Salle La Rome Antique",
    date: "20 Junho, 2026",
    time: "22H00 • 05H00",
    status: 'sold-out',
    price: 30,
    banner: "/images/event_2.jpg",
    isPast: true,
  },
  {
    id: "evt-03",
    title: "Festa São Pedro 2026",
    location: "Chã de Igreja, Santo Antão",
    venue: "Polivalente Chã de Igreja",
    date: "28 Junho, 2026",
    time: "A partir das 21H00",
    status: 'sold-out',
    price: 800,
    banner: "/images/event_3.jpg",
    isPast: true,
  },
  {
    id: "evt-04",
    title: "Novos Eventos a Caminho",
    location: "A anunciar",
    venue: "TBA",
    date: "Em breve",
    time: "—",
    status: 'available',
    price: 0,
    banner: "",
    isComingSoon: true,
  },
];

export default function Events() {
  const [eventsList, setEventsList] = useState<TourEvent[]>(TOUR_DATES);
  const [selectedEvent, setSelectedEvent] = useState<TourEvent | null>(null);
  
  // Checkout States
  const [orderStep, setOrderStep] = useState<'selection' | 'details' | 'success'>('selection');
  const [selectedZone, setSelectedZone] = useState<'pit' | 'vip' | 'general'>('pit');
  const [ticketQuantity, setTicketQuantity] = useState(1);

  useEffect(() => {
    async function loadEvents() {
      const data = await fetchEventsFromSupabase();
      if (data && data.length > 0) {
        setEventsList(data);
      }
    }
    loadEvents();
  }, []);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [ticketSerial, setTicketSerial] = useState('');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getZonePriceMultiplier = () => {
    if (selectedZone === 'vip') return 2.0; // VIP is double
    if (selectedZone === 'general') return 0.75; // General deck is cheaper
    return 1.0; // Standard Pit
  };

  const calculateTotal = (eventPrice: number) => {
    const basePrice = eventPrice * getZonePriceMultiplier();
    let total = basePrice * ticketQuantity;
    if (promoApplied) total = total * 0.9; // 10% discount
    return Math.round(total);
  };

  const handleApplyPromo = () => {
    brandAmbientAudio.playGuitarSwell();
    if (promoCode.trim().toUpperCase() === 'MALIBU10') {
      setPromoApplied(true);
    } else {
      alert("Código inválido. Tente 'MALIBU10'");
    }
  };

  const handleBookTicket = (event: TourEvent) => {
    brandAmbientAudio.playGuitarSwell();
    if (event.status === 'sold-out') return;
    setSelectedEvent(event);
    setOrderStep('selection');
    setTicketQuantity(1);
    setSelectedZone('pit');
    setPromoCode('');
    setPromoApplied(false);
    setUserName('');
    setUserEmail('');
  };

  const handleConfirmZone = () => {
    brandAmbientAudio.playGuitarSwell();
    setOrderStep('details');
  };

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail) return;

    brandAmbientAudio.playGuitarSwell();
    const serial = `MLB-${Math.floor(100000 + Math.random() * 900000)}-${selectedZone.toUpperCase()}`;
    setTicketSerial(serial);
    setOrderStep('success');
  };

  return (
    <section id="eventos" className="py-24 px-4 sm:px-12 lg:px-24 bg-[#EAE7E2] text-[#1A1A1A] relative overflow-hidden border-b border-black/5 select-none">
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .ticket-notch-left {
          position: absolute;
          left: -8px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          background-color: #EAE7E2;
          border-radius: 50%;
          border-right: 1px solid rgba(0, 0, 0, 0.08);
          z-index: 10;
        }
        .ticket-notch-right {
          position: absolute;
          right: -8px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          background-color: #EAE7E2;
          border-radius: 50%;
          border-left: 1px solid rgba(0, 0, 0, 0.08);
          z-index: 10;
        }
      `}</style>

      {/* Decorative ambient glows */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-[#FF6321]/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-24 w-96 h-96 bg-amber-600/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left space-y-2">
            <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#FF6321] font-bold block">Tour &amp; Desfiles</span>
            <h2 className="text-2xl sm:text-5xl font-serif font-black italic text-[#1A1A1A] tracking-tight leading-none uppercase">
              Shows & Eventos
            </h2>
            <div className="w-16 h-1 bg-[#FF6321] mt-2 rounded" />
          </div>
        </div>

        {/* CALENDAR POSTER LAYOUT (Desktop & Mobile Swipe versions) */}
        {isMobile ? (
          /* MOBILE: Horizontal Swipe Ticket Cards */
          <div className="w-full overflow-hidden">
            <div 
              className="scrollbar-hide flex gap-6 overflow-x-auto w-full px-4 py-6"
              style={{ scrollSnapType: 'x mandatory', scrollBehavior: 'smooth' }}
            >
              {eventsList.map((evt) => {
                const isSoldOut = evt.status === 'sold-out';
                return (
                  <div
                    key={evt.id}
                    className="flex-shrink-0 w-[82vw] scroll-snap-align-center"
                    style={{ scrollSnapAlign: 'center' }}
                  >
                    {/* Physical ticket shape */}
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between h-[62vh] relative border border-black/5 text-left">
                      {/* Ticket cutouts */}
                      <div className="ticket-notch-left" />
                      <div className="ticket-notch-right" />

                      {/* Ticket Top: Banner image */}
                      <div className="h-[40%] relative bg-stone-100 overflow-hidden">
                        <img 
                          src={resolveImageUrl(evt.banner)} 
                          alt={evt.title} 
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute top-4 left-4">
                          <span className={`text-[9px] font-mono tracking-wider px-2.5 py-1 rounded font-bold uppercase shadow-sm ${
                            isSoldOut 
                              ? 'bg-stone-200 text-stone-600'
                              : evt.status === 'few-left'
                                ? 'bg-rose-500 text-white animate-pulse'
                                : 'bg-emerald-500 text-white'
                          }`}>
                            {isSoldOut ? 'Esgotado' : evt.status === 'few-left' ? 'Últimos bilhetes' : 'Disponível'}
                          </span>
                        </div>
                        <div className="absolute top-4 right-4 text-white">
                          <span className="text-[9px] font-mono uppercase bg-black/40 backdrop-blur-sm px-2 py-1 rounded border border-white/10 font-bold">
                            {evt.date}
                          </span>
                        </div>
                      </div>

                      {/* Ticket Middle: Specs */}
                      <div className="p-5 flex-grow flex flex-col justify-between border-b border-dashed border-stone-200">
                        <div className="space-y-1.5">
                          <h4 className="font-serif font-black italic text-base sm:text-lg uppercase leading-tight text-[#1A1A1A] line-clamp-2">
                            {evt.title}
                          </h4>
                          <p className="text-stone-500 text-xs flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#FF6321]" /> {evt.location} • {evt.venue}
                          </p>
                        </div>
                      </div>

                      {/* Ticket Bottom: CTA */}
                      <div className="p-5 bg-stone-50/50 flex flex-col border-t border-dashed border-stone-200/40">
                        <div className="flex justify-between items-baseline mb-3">
                          <span className="text-[9px] uppercase font-mono tracking-wider text-stone-400 font-bold">Ingresso único</span>
                          <span className="text-lg font-serif font-black text-[#1A1A1A]">{evt.price},00€</span>
                        </div>
                        <button
                          disabled={isSoldOut}
                          onClick={() => handleBookTicket(evt)}
                          className={`w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm ${
                            isSoldOut
                              ? 'bg-stone-200 text-stone-400 border border-stone-300 cursor-not-allowed'
                              : 'bg-[#1A1A1A] text-white orange-glow active:scale-95'
                          }`}
                        >
                          <Ticket className="w-3.5 h-3.5" />
                          {isSoldOut ? 'Esgotado' : 'Reservar'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Visual swipe hint */}
            <div className="text-center mt-2 text-[9px] font-mono tracking-widest text-stone-400 uppercase">
              ← Deslize para explorar a tour →
            </div>
          </div>
        ) : (
          /* DESKTOP: Festival Poster Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(eventsList as ExtendedEvent[]).map((evt) => {
              const isSoldOut = evt.status === 'sold-out';
              const isPast = (evt as ExtendedEvent).isPast ?? false;
              const isComingSoon = (evt as ExtendedEvent).isComingSoon ?? false;

              /* ── COMING SOON CARD ── */
              if (isComingSoon) return (
                <motion.div key={evt.id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.35 }}
                  className="group relative rounded-2xl overflow-hidden shadow-lg border-2 border-dashed border-[#FF6321]/35 flex flex-col items-center justify-center h-[480px] bg-[#FAF8F5] cursor-default"
                >
                  {/* animated background glow */}
                  <motion.div
                    animate={{ opacity: [0.06, 0.16, 0.06], scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,99,33,0.12) 0%, transparent 70%)' }}
                  />
                  {/* corner accents */}
                  <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#FF6321]/35 rounded-tl" />
                  <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#FF6321]/35 rounded-tr" />
                  <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#FF6321]/35 rounded-bl" />
                  <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#FF6321]/35 rounded-br" />

                  <div className="relative z-10 flex flex-col items-center text-center px-8">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-20 h-20 rounded-full bg-[#FF6321]/10 border border-[#FF6321]/25 flex items-center justify-center mb-6"
                    >
                      <Sparkles className="w-8 h-8 text-[#FF6321]" />
                    </motion.div>
                    <span className="text-[9px] font-mono uppercase tracking-[0.35em] text-[#FF6321] font-bold block mb-3">Em Breve</span>
                    <h4 className="text-xl font-serif font-black italic text-[#1A1A1A] uppercase leading-tight mb-3">
                      Novos Eventos<br/>a Caminho
                    </h4>
                    <p className="text-stone-400 text-xs leading-relaxed mb-7">
                      Fique atento — novos concertos e aparições da Josslyn serão anunciados em breve.
                    </p>
                    <motion.div
                      animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}
                      className="flex items-center gap-1.5 text-[#FF6321] text-[10px] font-bold font-mono uppercase tracking-wider border border-[#FF6321]/30 px-4 py-2 rounded-full"
                    >
                      <Bell className="w-3.5 h-3.5" /> Activar Alertas
                    </motion.div>
                  </div>
                </motion.div>
              );

              /* ── PAST EVENT CARD (grayscale) ── */
              /* ── REGULAR / PAST EVENT CARD ── */
              return (
                <div
                  key={evt.id}
                  className={`group relative rounded-2xl overflow-hidden shadow-lg border border-black/5 flex flex-col justify-between h-[480px] bg-[#FAF8F5] transition-all duration-500 ${
                    isPast ? 'cursor-default' : isSoldOut ? 'opacity-65' : 'hover:shadow-2xl'
                  }`}
                >
                  {/* Poster Image Background */}
                  <div className="absolute inset-0 z-0">
                    <img
                      src={resolveImageUrl(evt.banner)}
                      alt={evt.title}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-all duration-[1.5s] ease-out ${
                        isPast
                          ? 'grayscale brightness-[0.55] contrast-[1.1]'
                          : 'group-hover:scale-105 group-hover:grayscale-0 grayscale-[40%] contrast-[1.1]'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                    {!isPast && <div className="absolute inset-0 bg-[#FF6321]/5 mix-blend-color-burn pointer-events-none" />}
                  </div>

                  {/* Poster Header Tag (Date & status) */}
                  <div className="relative z-10 p-5 flex items-center justify-between">
                    <span className="text-[9px] font-mono uppercase font-bold tracking-widest bg-white/20 backdrop-blur-sm border border-white/25 text-white px-2.5 py-1 rounded">
                      {evt.date}
                    </span>
                    {isPast ? (
                      <span className="text-[8px] font-mono uppercase tracking-widest font-black px-2 py-0.5 rounded bg-white/10 text-white/50 border border-white/15">
                        Evento Passado
                      </span>
                    ) : (
                      <span className={`text-[8px] font-mono uppercase tracking-widest font-black px-2 py-0.5 rounded ${
                        isSoldOut
                          ? 'bg-white/10 text-white/50 border border-white/10'
                          : evt.status === 'few-left'
                            ? 'bg-rose-500 text-white'
                            : 'bg-[#FF6321] text-white animate-pulse'
                      }`}>
                        {isSoldOut ? 'Esgotado' : evt.status === 'few-left' ? 'Poucos Bilhetes' : 'Reservas Abertas'}
                      </span>
                    )}
                  </div>

                  {/* Poster Footer */}
                  <div className="relative z-10 p-6 text-left text-white space-y-4">
                    <div className={`space-y-1.5 transform ${isPast ? '' : 'translate-y-3 group-hover:translate-y-0'} transition-transform duration-500 ease-out`}>
                      <h3 className="font-serif font-black italic text-xl sm:text-2xl uppercase leading-none tracking-tight">
                        {evt.title}
                      </h3>
                      <p className="text-white/60 text-xs flex items-center gap-1 font-light">
                        <MapPin className="w-3.5 h-3.5 text-[#FF6321]" /> {evt.venue}
                      </p>
                      <p className="text-[#FFB080] text-[9px] font-mono tracking-widest uppercase">
                        {evt.location}
                      </p>
                    </div>

                    {isPast ? (
                      /* Past: show "ended" note always visible */
                      <div className="pt-4 border-t border-white/10">
                        <p className="text-white/35 text-[10px] font-mono uppercase tracking-widest italic">
                          Este evento já decorreu
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between pt-4 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                        <div>
                          <span className="text-[8px] uppercase font-mono tracking-wider text-white/40 block">Ingresso Único</span>
                          <span className="text-xl font-serif font-black text-white">{evt.price},00€</span>
                        </div>
                        <button
                          disabled={isSoldOut}
                          onClick={() => handleBookTicket(evt)}
                          className={`py-2.5 px-4 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-md ${
                            isSoldOut
                              ? 'bg-white/10 text-white/30 border border-white/5 cursor-not-allowed'
                              : 'bg-[#FF6321] text-white orange-glow hover:bg-white hover:text-[#FF6321]'
                          }`}
                        >
                          <Ticket className="w-3.5 h-3.5" />
                          {isSoldOut ? 'Esgotado' : 'Comprar'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        )}
      </div>

      {/* COMPRAR TICKETS CHECKOUT GATEWAY */}
      <AnimatePresence>
        {selectedEvent && (
          isMobile ? (
            /* MOBILE ONLY: Sliding Bottom Sheet Checkout */
            <div className="fixed inset-0 z-50 flex items-end justify-center select-none bg-stone-950/80 backdrop-blur-sm" onClick={() => setSelectedEvent(null)}>
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="bg-[#FAF8F5] border-t border-black/10 rounded-t-3xl max-h-[85vh] w-full overflow-y-auto shadow-2xl p-6 relative text-[#1A1A1A]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close handle bar */}
                <div className="w-12 h-1.5 bg-stone-300 rounded-full mx-auto mb-5 cursor-pointer" onClick={() => setSelectedEvent(null)} />
                
                {/* Event Name */}
                <div className="mb-5 space-y-1 pr-6 text-left">
                  <span className="text-[9px] uppercase font-mono text-[#FF6321] tracking-[0.2em] font-bold block">RESERVA DE BILHETE</span>
                  <h4 className="text-xl font-serif font-black italic text-[#1A1A1A] uppercase leading-tight">
                    {selectedEvent.title}
                  </h4>
                  <p className="text-stone-500 text-xs flex items-center gap-1 font-semibold">
                    <MapPin className="w-3 h-3 text-[#FF6321]" /> {selectedEvent.venue}
                  </p>
                </div>

                <div className="h-px bg-black/5 mb-5" />

                {/* Checkout forms */}
                {orderStep === 'selection' && (
                  <div className="space-y-5">
                    {/* Zones Selection */}
                    <div className="space-y-2 text-left">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block font-bold">Escolha a Área</label>
                      <div className="space-y-2">
                        {/* VIP */}
                        <button
                          onClick={() => { brandAmbientAudio.playGuitarSwell(); setSelectedZone('vip'); }}
                          className={`w-full p-3 rounded-xl border text-left transition flex items-center justify-between cursor-pointer ${
                            selectedZone === 'vip' 
                              ? 'bg-[#FF6321]/15 border-[#FF6321] text-stone-900 font-bold' 
                              : 'bg-white border-black/5 text-stone-500'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-bold uppercase text-[#1A1A1A]">VIP Sand Lounge</p>
                            <p className="text-[9px] text-stone-500 mt-0.5 leading-tight">Frente de palco, T-shirt incluída, open-bar.</p>
                          </div>
                          <span className="text-sm font-black text-[#FF6321] font-serif">{(selectedEvent.price * 2).toFixed(0)}€</span>
                        </button>

                        {/* Pit */}
                        <button
                          onClick={() => { brandAmbientAudio.playGuitarSwell(); setSelectedZone('pit'); }}
                          className={`w-full p-3 rounded-xl border text-left transition flex items-center justify-between cursor-pointer ${
                            selectedZone === 'pit' 
                              ? 'bg-[#FF6321]/15 border-[#FF6321] text-stone-900 font-bold' 
                              : 'bg-white border-black/5 text-stone-500'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-bold uppercase text-[#1A1A1A]">Wave Front Pit</p>
                            <p className="text-[9px] text-stone-500 mt-0.5 leading-tight"> deck colado ao artista, energia máxima.</p>
                          </div>
                          <span className="text-sm font-black text-[#FF6321] font-serif">{selectedEvent.price}€</span>
                        </button>

                        {/* General */}
                        <button
                          onClick={() => { brandAmbientAudio.playGuitarSwell(); setSelectedZone('general'); }}
                          className={`w-full p-3 rounded-xl border text-left transition flex items-center justify-between cursor-pointer ${
                            selectedZone === 'general' 
                              ? 'bg-[#FF6321]/15 border-[#FF6321] text-stone-900 font-bold' 
                              : 'bg-white border-black/5 text-stone-500'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-bold uppercase text-[#1A1A1A]">Sunset General Deck</p>
                            <p className="text-[9px] text-stone-500 mt-0.5 leading-tight">Visual do pôr do sol, feira gastronómica.</p>
                          </div>
                          <span className="text-sm font-black text-[#FF6321] font-serif">{(selectedEvent.price * 0.75).toFixed(0)}€</span>
                        </button>
                      </div>
                    </div>

                    {/* Quantity counter */}
                    <div className="flex items-center justify-between bg-[#EAE7E2]/50 p-3.5 rounded-xl border border-black/5 text-left">
                      <div>
                        <p className="text-xs font-mono uppercase font-bold tracking-wider text-stone-650">Quantidade</p>
                        <p className="text-[9px] text-stone-500 mt-0.5">Máximo 4 bilhetes</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => { if (ticketQuantity > 1) setTicketQuantity(prev => prev - 1); }}
                          className="w-8 h-8 rounded-full bg-white border border-black/10 font-bold flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-base font-bold font-serif w-4 text-center">{ticketQuantity}</span>
                        <button
                          onClick={() => { if (ticketQuantity < 4) setTicketQuantity(prev => prev + 1); }}
                          className="w-8 h-8 rounded-full bg-white border border-black/10 font-bold flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Promo Code & pricing total */}
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Código Promocional"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="flex-1 bg-white border border-black/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none placeholder-stone-400 uppercase tracking-widest font-mono"
                        />
                        <button
                          onClick={handleApplyPromo}
                          className="px-4 py-2.5 bg-[#1A1A1A] text-white text-xs font-mono font-bold uppercase rounded-xl cursor-pointer"
                        >
                          Aplicar
                        </button>
                      </div>
                      {promoApplied && (
                        <p className="text-emerald-600 text-[10px] font-mono font-bold flex items-center gap-1 text-left px-1">
                          ✓ 10% Desconto Ativo!
                        </p>
                      )}

                      <div className="p-3 bg-[#EAE7E2]/70 border border-black/5 rounded-xl flex justify-between items-baseline text-left">
                        <span className="text-[10px] uppercase font-mono tracking-widest font-bold">Total:</span>
                        <span className="text-2xl font-serif font-black text-[#FF6321]">{calculateTotal(selectedEvent.price)}€</span>
                      </div>

                      <button
                        onClick={handleConfirmZone}
                        className="w-full py-3.5 bg-[#1A1A1A] hover:bg-[#FF6321] text-white rounded-xl transition font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm orange-glow"
                      >
                        Continuar <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: CIVIL DETAILS */}
                {orderStep === 'details' && (
                  <form onSubmit={handleSubmitDetails} className="space-y-4 text-left">
                    <div className="bg-[#EAE7E2]/50 border border-black/5 p-3.5 rounded-xl text-stone-700 space-y-0.5">
                      <p className="text-[9px] font-mono font-bold text-stone-500 uppercase">Resumo da Compra:</p>
                      <p className="text-xs font-bold text-stone-900 uppercase">{selectedZone.toUpperCase()} Setor — {ticketQuantity} Ingressos</p>
                      <p className="text-xs text-[#FF6321] font-mono font-bold">Total: {calculateTotal(selectedEvent.price)}€</p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-[9px] font-mono text-stone-500 uppercase block mb-1">Nome do Titular</span>
                        <input
                          type="text"
                          required
                          placeholder="Nome Completo"
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          className="w-full bg-white border border-black/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <span className="text-[9px] font-mono text-stone-500 uppercase block mb-1">Email de Entrega</span>
                        <input
                          type="email"
                          required
                          placeholder="seuemail@exemplo.com"
                          value={userEmail}
                          onChange={(e) => setUserEmail(e.target.value)}
                          className="w-full bg-white border border-black/10 rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setOrderStep('selection')}
                        className="py-3 px-4 border border-black/10 text-stone-850 rounded-xl text-xs font-mono uppercase cursor-pointer"
                      >
                        Voltar
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-3 bg-[#1A1A1A] hover:bg-[#FF6321] text-white rounded-xl font-bold uppercase tracking-widest text-xs cursor-pointer"
                      >
                        Emitir Bilhete
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 3: MOBILE SUCCESS TICKET */}
                {orderStep === 'success' && (
                  <div className="space-y-6 text-center py-2">
                    <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-500 border border-emerald-200">
                      <Check className="w-6 h-6" />
                    </div>

                    <div className="space-y-1">
                      <h5 className="text-lg font-serif font-black italic uppercase">Reserva Concluída!</h5>
                      <p className="text-stone-500 text-[10px] leading-relaxed max-w-xs mx-auto">
                        Ingresso registado. Enviámos o bilhete oficial para o e-mail informado.
                      </p>
                    </div>

                    {/* Pass card layout */}
                    <div className="border border-black/10 rounded-2xl bg-[#EAE7E2] overflow-hidden divide-y divide-dashed divide-stone-300 max-w-xs mx-auto shadow-lg relative text-stone-900">
                      <div className="absolute top-1/2 -mt-1.5 -left-1.5 w-3 h-3 rounded-full bg-[#FAF8F5] border-r border-black/10" />
                      <div className="absolute top-1/2 -mt-1.5 -right-1.5 w-3 h-3 rounded-full bg-[#FAF8F5] border-l border-black/10" />

                      <div className="p-4 bg-white/80 flex items-center justify-between text-left">
                        <div>
                          <span className="text-[8px] font-mono tracking-widest text-[#FF6321] font-bold block">EXPERIÊNCIA OFICIAL</span>
                          <span className="text-xs font-serif font-black tracking-widest uppercase">MALIBU PASS</span>
                        </div>
                        <span className="px-2 py-0.5 border border-black/10 text-[8px] font-mono rounded font-bold bg-white">{ticketSerial}</span>
                      </div>

                      <div className="p-4 text-left grid grid-cols-2 gap-3 text-[10px] font-semibold">
                        <div>
                          <span className="text-[8px] font-mono text-stone-500 block">Titular</span>
                          <span className="font-bold truncate block">{userName}</span>
                        </div>
                        <div>
                          <span className="text-[8px] font-mono text-stone-500 block">Setor</span>
                          <span className="font-bold text-[#FF6321] uppercase block">{selectedZone}</span>
                        </div>
                        <div>
                          <span className="text-[8px] font-mono text-stone-500 block">Data</span>
                          <span className="font-bold block">{selectedEvent.date}</span>
                        </div>
                        <div>
                          <span className="text-[8px] font-mono text-stone-500 block">Ingressos</span>
                          <span className="font-bold block">{ticketQuantity}x</span>
                        </div>
                      </div>

                      <div className="p-4 flex flex-col items-center space-y-2 bg-white/30">
                        <div className="h-8 w-full flex items-stretch gap-[2px] justify-center opacity-70">
                          {Array.from({ length: 30 }).map((_, i) => (
                            <div
                              key={i}
                              className="bg-black"
                              style={{ width: `${(i % 3 === 0 ? 3 : i % 4 === 0 ? 1 : 2)}px` }}
                            />
                          ))}
                        </div>
                        <span className="text-[8px] font-mono text-stone-400 uppercase tracking-widest font-bold">Mostrar bilhete à entrada</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedEvent(null)}
                      className="w-full py-3 border border-black/10 text-stone-700 rounded-xl text-xs font-mono uppercase font-bold cursor-pointer"
                    >
                      Fechar
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          ) : (
            /* DESKTOP VIEW: Premium Centered Modal Checkout */
            <div className="fixed inset-0 bg-stone-950/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setSelectedEvent(null)}>
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FAF8F5] border border-black/10 rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative text-[#1A1A1A]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Dismiss X button */}
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-4 right-4 p-2.5 bg-stone-250 hover:bg-[#FF6321] text-stone-800 hover:text-white rounded-full transition cursor-pointer font-bold leading-none w-8 h-8 flex items-center justify-center text-xs"
                >
                  ✕
                </button>

                {/* Modal Title */}
                <div className="mb-6 space-y-1.5 pr-6 text-left">
                  <span className="text-[10px] uppercase font-mono text-[#FF6321] tracking-[0.2em] font-bold block">RESERVA DE TICKETS EXCLUSIVA</span>
                  <h4 className="text-xl sm:text-2xl font-serif font-black italic text-[#1A1A1A] uppercase leading-tight">
                    {selectedEvent.title}
                  </h4>
                  <p className="text-stone-600 text-xs flex items-center gap-1 font-semibold">
                    <MapPin className="w-3 h-3 text-[#FF6321]" /> {selectedEvent.location} • {selectedEvent.venue}
                  </p>
                </div>

                <div className="h-px bg-black/5 mb-6" />

                {/* STEP 1: OPTIONS SELECT */}
                {orderStep === 'selection' && (
                  <div className="space-y-6">
                    {/* Areas selector */}
                    <div className="space-y-3 text-left">
                      <label className="text-[11px] font-mono uppercase tracking-widest text-stone-500 block font-bold">Escolha o Setor da Experiência</label>
                      <div className="space-y-2.5">
                        {/* VIP */}
                        <button
                          onClick={() => { brandAmbientAudio.playGuitarSwell(); setSelectedZone('vip'); }}
                          className={`w-full p-4 rounded-xl border text-left transition duration-300 flex items-center justify-between cursor-pointer ${
                            selectedZone === 'vip' 
                              ? 'bg-[#FF6321]/10 border-[#FF6321] text-stone-900 shadow-sm font-bold' 
                              : 'bg-white border-black/5 text-stone-500 hover:border-black/15'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-bold tracking-wide uppercase text-[#1A1A1A] flex items-center gap-1">
                              VIP Sand Lounge <Sparkles className="w-3.5 h-3.5 text-[#FF6321]" />
                            </p>
                            <p className="text-xs text-stone-600 mt-0.5 font-medium">Frente de palco, T-shirt merchan incluída, open-bar completo.</p>
                          </div>
                          <span className="text-base font-black text-[#FF6321] font-serif">{(selectedEvent.price * 2).toFixed(0)}€</span>
                        </button>

                        {/* Pit */}
                        <button
                          onClick={() => { brandAmbientAudio.playGuitarSwell(); setSelectedZone('pit'); }}
                          className={`w-full p-4 rounded-xl border text-left transition duration-300 flex items-center justify-between cursor-pointer ${
                            selectedZone === 'pit' 
                              ? 'bg-[#FF6321]/10 border-[#FF6321] text-stone-900 shadow-sm font-bold' 
                              : 'bg-white border-black/5 text-stone-500 hover:border-black/15'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-bold tracking-wide uppercase text-[#1A1A1A]">Wave Front Pit</p>
                            <p className="text-xs text-stone-600 mt-0.5 font-medium">Área principal colada ao deck do artista, energia máxima.</p>
                          </div>
                          <span className="text-base font-black text-[#FF6321] font-serif">{selectedEvent.price}€</span>
                        </button>

                        {/* General */}
                        <button
                          onClick={() => { brandAmbientAudio.playGuitarSwell(); setSelectedZone('general'); }}
                          className={`w-full p-4 rounded-xl border text-left transition duration-300 flex items-center justify-between cursor-pointer ${
                            selectedZone === 'general' 
                              ? 'bg-[#FF6321]/10 border-[#FF6321] text-stone-900 shadow-sm font-bold' 
                              : 'bg-white border-black/5 text-stone-500 hover:border-black/15'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-bold tracking-wide uppercase text-[#1A1A1A]">Sunset General Deck</p>
                            <p className="text-xs text-stone-600 mt-0.5 font-medium">Acesso à praia, feira de gastronomia regional, zona lounge.</p>
                          </div>
                          <span className="text-base font-black text-[#FF6321] font-serif">{(selectedEvent.price * 0.75).toFixed(0)}€</span>
                        </button>
                      </div>
                    </div>

                    {/* Quantity counter */}
                    <div className="flex items-center justify-between bg-[#EAE7E2] p-4 rounded-xl border border-black/5 text-left">
                      <div>
                        <p className="text-xs font-mono uppercase font-bold tracking-wider text-stone-650">Quantidade</p>
                        <p className="text-[10px] text-stone-500 mt-0.5 font-medium">Limite de 4 bilhetes por transação</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => { if (ticketQuantity > 1) setTicketQuantity(prev => prev - 1); }}
                          className="w-10 h-10 rounded-full bg-white border border-black/15 text-[#1A1A1A] font-bold hover:bg-stone-100 flex items-center justify-center cursor-pointer transition active:scale-90"
                        >
                          -
                        </button>
                        <span className="text-lg font-bold font-serif w-6 text-center">{ticketQuantity}</span>
                        <button
                          onClick={() => { if (ticketQuantity < 4) setTicketQuantity(prev => prev + 1); }}
                          className="w-10 h-10 rounded-full bg-white border border-black/15 text-[#1A1A1A] font-bold hover:bg-stone-100 flex items-center justify-center cursor-pointer transition active:scale-90"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Coupon Promo and total pricing */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Cupom de Desconto"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="flex-1 bg-white border border-black/10 rounded-xl px-4 py-3 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#FF6321] uppercase tracking-widest font-mono"
                        />
                        <button
                          onClick={handleApplyPromo}
                          className="py-3 px-4 bg-[#1A1A1A] hover:bg-[#FF6321] text-white text-xs font-mono font-bold uppercase rounded-xl transition cursor-pointer"
                        >
                          Aplicar
                        </button>
                      </div>
                      {promoApplied && (
                        <p className="text-emerald-600 text-[10px] font-mono font-bold flex items-center gap-1.5 px-1 text-left">
                          <Check className="w-3.5 h-3.5" /> 10% Desconto de Lançamento Ativo!
                        </p>
                      )}

                      <div className="p-4 bg-[#EAE7E2] border border-black/5 rounded-xl flex justify-between items-baseline text-left">
                        <span className="text-xs uppercase font-mono tracking-widest text-[#1A1A1A] font-bold">Total a Pagar:</span>
                        <span className="text-3xl font-serif font-black text-[#FF6321]">{calculateTotal(selectedEvent.price)}€</span>
                      </div>

                      <button
                        onClick={handleConfirmZone}
                        className="w-full py-3.5 bg-[#1A1A1A] hover:bg-[#FF6321] text-white rounded-xl transition font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md orange-glow"
                      >
                        Continuar Reserva <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: CIVIL FORM DETAILS */}
                {orderStep === 'details' && (
                  <form onSubmit={handleSubmitDetails} className="space-y-6 text-left">
                    <div className="bg-[#EAE7E2] border border-black/5 p-4 rounded-xl text-stone-700 space-y-1">
                      <p className="text-xs font-mono font-bold text-stone-500 uppercase">Resumo da Reserva:</p>
                      <p className="text-sm font-bold text-stone-900 uppercase">{selectedZone.toUpperCase()} Deck — {ticketQuantity} Unidades</p>
                      <p className="text-xs text-[#FF6321] font-mono font-bold">Valor: {calculateTotal(selectedEvent.price)}€ (Tudo incluído)</p>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[11px] font-mono uppercase tracking-widest text-stone-500 block font-bold">Identificação Civil do Portador</label>
                      <div className="space-y-3">
                        <div>
                          <span className="text-[10px] font-mono text-stone-500 uppercase block mb-1">Nome Completo do Titular</span>
                          <div className="relative">
                            <User className="absolute left-4 top-3 h-4.5 w-4.5 text-stone-400" />
                            <input
                              type="text"
                              required
                              placeholder="ex: João Silva"
                              value={userName}
                              onChange={(e) => setUserName(e.target.value)}
                              className="w-full bg-white border border-black/10 focus:border-[#FF6321] focus:ring-0 rounded-xl pl-12 pr-4 py-3 text-xs text-stone-900 focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <span className="text-[10px] font-mono text-stone-500 uppercase block mb-1">Email Principal de Confirmação</span>
                          <input
                            type="email"
                            required
                            placeholder="ex: joao@gmail.com"
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                            className="w-full bg-white border border-black/10 focus:border-[#FF6321] rounded-xl px-4 py-3 text-xs text-stone-900 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setOrderStep('selection')}
                        className="py-3 px-6 bg-transparent border border-black/10 hover:bg-stone-100 text-stone-800 rounded-xl transition text-xs font-mono uppercase cursor-pointer"
                      >
                        Voltar
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-3 bg-[#1A1A1A] hover:bg-[#FF6321] text-white rounded-xl font-bold uppercase tracking-widest text-xs transition duration-300 shadow-md cursor-pointer"
                      >
                        Emitir Bilhete Oficial
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 3: TRANSACTION SUCCESS TICKET RENDER */}
                {orderStep === 'success' && (
                  <div className="space-y-8 text-center py-4">
                    <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mx-auto text-emerald-500">
                      <Check className="w-8 h-8 font-black" />
                    </div>

                    <div className="space-y-2">
                      <h5 className="text-xl font-serif font-black italic uppercase text-stone-950">Transação Concluída!</h5>
                      <p className="text-stone-650 text-xs max-w-sm mx-auto leading-relaxed">
                        Seu ingresso foi gerado e registrado. Enviamos uma cópia oficial para <strong className="text-stone-900 font-semibold">{userEmail}</strong>.
                      </p>
                    </div>

                    {/* PASS BOARDING CARD */}
                    <div className="border border-black/10 rounded-2xl bg-[#EAE7E2] overflow-hidden divide-y divide-dashed divide-stone-300 max-w-sm mx-auto shadow-xl relative text-stone-900">
                      <div className="absolute top-1/2 -mt-2 -left-2 w-4 h-4 rounded-full bg-[#FAF8F5] border-r border-black/10" />
                      <div className="absolute top-1/2 -mt-2 -right-2 w-4 h-4 rounded-full bg-[#FAF8F5] border-l border-black/10" />

                      <div className="p-5 bg-white/85 flex items-center justify-between text-left">
                        <div>
                          <span className="text-[9px] uppercase font-mono tracking-widest text-[#FF6321] font-bold block">EXPERIÊNCIA OFICIAL</span>
                          <span className="text-sm font-serif font-black text-stone-950 tracking-widest uppercase">MALIBU BOARDING</span>
                        </div>
                        <span className="px-2.5 py-1 border border-black/10 text-[9px] font-mono rounded text-stone-700 font-bold bg-white">{ticketSerial}</span>
                      </div>

                      <div className="p-5 text-left grid grid-cols-2 gap-4 text-xs font-semibold">
                        <div>
                          <span className="text-[9px] uppercase font-mono text-stone-500 block">Titular</span>
                          <span className="font-bold text-stone-900 truncate block mt-0.5">{userName}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-mono text-stone-500 block">Setor</span>
                          <span className="font-bold text-[#FF6321] uppercase block mt-0.5">{selectedZone} lounge</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-mono text-stone-500 block">Data &amp; Hora</span>
                          <span className="font-bold text-stone-900 block mt-0.5">{selectedEvent.date}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-mono text-stone-500 block">Unidades</span>
                          <span className="font-bold text-stone-900 block mt-0.5">{ticketQuantity} x ingressos</span>
                        </div>
                      </div>

                      <div className="p-5 flex flex-col items-center space-y-3 bg-white/40">
                        <div className="h-10 w-full flex items-stretch gap-[2.5px] justify-center opacity-80 overflow-hidden">
                          {Array.from({ length: 42 }).map((_, i) => (
                            <div
                              key={i}
                              className="bg-black"
                              style={{ width: `${(i % 3 === 0 ? 3 : i % 5 === 0 ? 1 : 2)}px` }}
                            />
                          ))}
                        </div>
                        <span className="text-[9px] font-mono text-stone-500 uppercase tracking-widest font-bold">Apresentar no celular na entrada</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedEvent(null)}
                      className="py-2.5 px-6 border border-black/10 hover:bg-stone-100 text-stone-705 rounded-xl transition text-xs font-mono uppercase cursor-pointer font-bold"
                    >
                      Fechar Janela
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          )
        )}
      </AnimatePresence>
    </section>
  );
}
