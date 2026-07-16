import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Quote, ArrowUpRight, X, ChevronLeft, ChevronRight, MapPin, Music2, Film, Star } from 'lucide-react';
import { brandAmbientAudio } from '../utils/audio';

/* ══════════════════════════════════════════════════════════════
   GALLERY DATA
══════════════════════════════════════════════════════════════ */
const GALLERY_FULL = [
  { src: '/images/josslyn_1.jpg',  label: 'JOSSLYN · 01', tag: 'Studio' },
  { src: '/images/josslyn_2.jpg',  label: 'JOSSLYN · 02', tag: 'Studio' },
  { src: '/images/josslyn_3.jpg',  label: 'JOSSLYN · 03', tag: 'Studio' },
  { src: '/images/josslyn_4.jpg',  label: 'JOSSLYN · 04', tag: 'Outdoor' },
  { src: '/images/josslyn_5.jpg',  label: 'JOSSLYN · 05', tag: 'Dynamic' },
  { src: '/images/josslyn_6.jpg',  label: 'JOSSLYN · 06', tag: 'Editorial' },
  { src: '/images/josslyn_7.jpg',  label: 'JOSSLYN · 07', tag: 'Portrait' },
  { src: '/images/josslyn_8.jpg',  label: 'JOSSLYN · 08', tag: 'Close-up' },
  { src: '/images/josslyn_9.jpg',  label: 'JOSSLYN · 09', tag: 'Campaign' },
  { src: '/images/josslyn_10.jpg', label: 'JOSSLYN · 10', tag: 'Backstage' },
  { src: '/images/josslyn_11.jpg', label: 'JOSSLYN · 11', tag: 'Live' },
];

const MILESTONES = [
  { icon: <Star className="w-4 h-4" />, year: '2010', title: 'Ídolos', desc: 'Revelação nacional na 4.ª edição do programa televisivo Ídolos, em Portugal.' },
  { icon: <Music2 className="w-4 h-4" />, year: '2025', title: 'EP Malibu', desc: 'Novo projeto discográfico — maturidade musical e identidade criativa renovada.' },
  { icon: <Film className="w-4 h-4" />, year: '2025', title: 'Cinema', desc: 'Estreia no cinema com "Maldito Amor", produção angolana sobre fama e paixão.' },
];

const COLLABS = ['Djodje','Yasmine','Edgar Domingos','Dynamo','Jimmy P','Tó Semedo','MC Acondize','Mark Delman','Big Z Patronato','Hélio Batalha','Rods Wires'];

/* ══════════════════════════════════════════════════════════════
   LIGHTBOX
══════════════════════════════════════════════════════════════ */
function Lightbox({ photos, index, onClose, onPrev, onNext }: {
  photos: typeof GALLERY_FULL; index: number;
  onClose: () => void; onPrev: () => void; onNext: () => void;
}) {
  const photo = photos[index];
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="relative max-w-4xl w-full"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose}
          className="absolute -top-14 right-0 w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition cursor-pointer">
          <X className="w-5 h-5" />
        </button>
        <div className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
          <img src={photo.src} alt={photo.label} className="w-full max-h-[80vh] object-contain bg-[#080808]" />
        </div>
        <div className="flex items-center justify-between mt-5 px-1">
          <div>
            <p className="text-white text-sm font-bold tracking-wide">{photo.label}</p>
            <p className="text-stone-500 text-[10px] font-mono uppercase tracking-[0.25em] mt-0.5">{photo.tag}</p>
          </div>
          <span className="text-stone-600 text-xs font-mono">{index + 1} / {photos.length}</span>
        </div>
        <button onClick={onPrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition cursor-pointer border border-white/10">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={onNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition cursor-pointer border border-white/10">
          <ChevronRight className="w-5 h-5" />
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════
   GALLERY CARD
══════════════════════════════════════════════════════════════ */
function GalleryCard({ src, label, tag, idx, className, objectPos, openLightbox, delay }: {
  src: string; label: string; tag: string; idx: number; className: string;
  objectPos: string; openLightbox: (i: number) => void; delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      onClick={() => openLightbox(idx)}
      className={`relative rounded-2xl overflow-hidden cursor-pointer group shadow-xl ring-1 ring-white/10 ${className}`}
    >
      <img src={src} alt={label} loading="lazy"
        className={`w-full h-full object-cover ${objectPos} group-hover:scale-[1.07] transition duration-700`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
        <div className="bg-white/15 backdrop-blur-sm rounded-full p-3.5 border border-white/25 shadow-lg">
          <ArrowUpRight className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
        <p className="text-white font-bold text-xs">{label}</p>
        <p className="text-stone-300 text-[9px] font-mono uppercase tracking-widest mt-0.5">{tag} · 2025</p>
      </div>
      <span className="absolute top-3 right-3 text-[9px] font-mono text-white/60 uppercase tracking-widest bg-black/40 backdrop-blur-sm border border-white/15 rounded px-2 py-0.5">
        {tag}
      </span>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════ */
export default function About() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  const openLightbox = (i: number) => { brandAmbientAudio.playGuitarSwell(); setLightboxIdx(i); };
  const closeLightbox = () => setLightboxIdx(null);
  const prevPhoto = () => setLightboxIdx(i => ((i ?? 0) - 1 + GALLERY_FULL.length) % GALLERY_FULL.length);
  const nextPhoto = () => setLightboxIdx(i => ((i ?? 0) + 1) % GALLERY_FULL.length);

  return (
    <>
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox photos={GALLERY_FULL} index={lightboxIdx} onClose={closeLightbox} onPrev={prevPhoto} onNext={nextPhoto} />
        )}
      </AnimatePresence>

      {/*
        ── DEGRADÊ PRINCIPAL ──
        A secção começa em branco puro (#ffffff) no topo (HERO),
        e vai escurecendo progressivamente até ao charcoal escuro (#111111)
        nas secções inferiores — usando layers individuais com cores
        contrastantes em cada bloco.
      */}
      <section id="about" className="overflow-hidden" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f0ede8 18%, #d6cfc7 36%, #9b8f84 54%, #4a3f38 72%, #1c1512 88%, #0e0b09 100%)' }}>

        {/* ══════════════════════════════════════════════════
            HERO — "JOSSLYN" texto atrás do cutout PNG
        ══════════════════════════════════════════════════ */}
        <div ref={heroRef} className="relative min-h-[92vh] overflow-hidden flex flex-col justify-end">

          {/* ── LAYER 1: Grid overlay subtil ── */}
          <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]"
            style={{ backgroundImage: 'linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)', backgroundSize: '44px 44px' }} />

          {/* ── LAYER 2: Logo da Artista de fundo ── */}
          <div className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <motion.img
              src="/images/joss_logo.png"
              alt="Josslyn Logo"
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 0.16, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="w-[70vw] max-w-[850px] h-auto object-contain mix-blend-multiply"
            />
          </div>

          {/* ── LAYER 3: Cutout PNG — sem fundo, texto aparece dos dois lados ── */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
            style={{ y: parallaxY }}
            className="absolute z-[2] bottom-0 left-1/2 -translate-x-[38%] w-[40vw] max-w-[500px] min-w-[300px] pointer-events-none"
          >
            <img
              src="/images/josslyn_cutout.png"
              alt="Josslyn"
              loading="lazy"
              className="w-full h-auto object-contain object-bottom"
              style={{
                /* Fade subtil só na base para fundir com a secção abaixo */
                maskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 80%, transparent 100%)',
              }}
            />
          </motion.div>

          {/* ── LAYER 4: Glow laranja animado ── */}
          <motion.div
            animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.14, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 right-1/3 w-80 h-80 rounded-full pointer-events-none z-[1]"
            style={{ background: 'radial-gradient(circle, rgba(255,99,33,0.2) 0%, transparent 70%)' }}
          />

          {/* ── LAYER 5: Conteúdo textual — canto inferior esquerdo ── */}
          <div className="relative z-[3] px-6 sm:px-14 lg:px-24 pb-14 max-w-7xl mx-auto w-full">
            <motion.span
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="text-[11px] uppercase font-mono tracking-[0.4em] text-[#FF6321] font-bold block mb-5">
              <MapPin className="inline w-3 h-3 mr-1 -mt-0.5" />
              Santo Antão, Cabo Verde · Portugal
            </motion.span>
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xs sm:max-w-sm"
            >
              <p className="text-[#2a1f18] text-[13px] sm:text-sm font-light leading-relaxed mb-5">
                Voz cabo-verdiana que conquistou o mundo lusófono —{' '}
                <span className="font-semibold text-[#1a1209]">artista, cantora e actriz.</span>
              </p>
              <motion.div
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
                className="w-20 h-0.5 bg-gradient-to-r from-[#FF6321] to-transparent origin-left"
              />
            </motion.div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════
            BIO BLOCK — zona bege/creme → letras escuras
        ══════════════════════════════════════════════════ */}
        <div className="relative px-6 sm:px-14 lg:px-24 py-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
          {/* Linha divisória */}
          <div className="absolute bottom-0 left-6 right-6 sm:left-14 sm:right-14 lg:left-24 lg:right-24 h-px bg-gradient-to-r from-transparent via-[#9b8f84]/40 to-transparent" />

          {/* LEFT — bio */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-8">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#9b8f84] font-bold">Biografia</span>
              <h3 className="text-3xl sm:text-4xl font-serif font-black italic text-[#1c1208] uppercase tracking-tight">
                Joceline "Josslyn" Medina
              </h3>
              <p className="text-[11px] font-mono text-[#FF6321] uppercase tracking-widest">18 Dezembro 1990 · Santo Antão, Cabo Verde</p>
            </div>

            <div className="space-y-5 text-[#4a3f38] text-sm font-light leading-[1.9]">
              <p>
                Natural da ilha de Santo Antão, em Cabo Verde, Joceline{' '}
                <span className="text-[#1c1208] font-semibold">"Josslyn"</span> Medina nasceu a 18 de dezembro de 1990. Dotada de um talento vocal singular e de um carisma marcante, ganhou projeção em{' '}
                <span className="text-[#1c1208] font-semibold">2010</span> ao participar na quarta edição do programa televisivo{' '}
                <span className="text-[#FF6321] font-semibold">Ídolos</span>, em Portugal.
              </p>
              <p>
                Desde então, afirmou-se como uma das{' '}
                <span className="text-[#1c1208] font-semibold">vozes mais destacadas da música lusófona contemporânea</span>, colaborando com Djodje, Yasmine, Edgar Domingos, Dynamo, Jimmy P e Hélio Batalha. As suas músicas acumulam{' '}
                <span className="text-[#1c1208] font-semibold">milhões de visualizações</span> e já atuou em palcos de Portugal, Cabo Verde, Moçambique e EUA.
              </p>
              <p>
                Em 2025, reforçou a presença com o sucesso{' '}
                <span className="text-[#FF6321] font-semibold">"Malibu"</span>, o EP homónimo e colaborações com Hélio Batalha e Rods Wires. Estreou-se ainda no cinema com a longa-metragem angolana{' '}
                <em className="text-[#1c1208]">"Maldito Amor"</em>.
              </p>
            </div>

            {/* Quote */}
            <div className="relative pl-6 py-3 border-l-2 border-[#FF6321]">
              <Quote className="absolute -left-3 -top-2 w-5 h-5 text-[#FF6321] fill-current" />
              <p className="italic text-[#4a3f38] text-sm font-serif leading-relaxed">
                "Com versatilidade, autenticidade e constante evolução, Josslyn continua a conquistar públicos dentro e fora da lusofonia."
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 pt-5 border-t border-[#9b8f84]/25">
              {[{ val: '2010', label: 'Ídolos' }, { val: '15+', label: 'Anos carreira' }, { val: 'M+', label: 'Streams' }, { val: '5', label: 'Países' }].map(s => (
                <motion.div key={s.label} whileHover={{ y: -3, scale: 1.05 }} className="text-left cursor-default">
                  <p className="text-2xl font-black font-serif italic text-[#1c1208]">{s.val}</p>
                  <p className="text-[9px] font-mono text-[#9b8f84] uppercase tracking-widest mt-0.5">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — retrato + milestones */}
          <div className="lg:col-span-2 space-y-4">
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="relative group cursor-pointer" onClick={() => openLightbox(6)}>
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#FF6321]/30 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition duration-700" />
              <div className="relative rounded-3xl overflow-hidden ring-1 ring-[#9b8f84]/30 shadow-2xl">
                <img src="/images/josslyn_7.jpg" alt="Josslyn" loading="lazy"
                  className="w-full aspect-[3/4] object-cover group-hover:scale-[1.04] transition duration-700"
                  style={{ objectPosition: '50% 20%' }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                  <div className="bg-white/15 backdrop-blur-sm rounded-full p-4 border border-white/25">
                    <ArrowUpRight className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-white font-bold text-sm">JOSSLYN</p>
                  <p className="text-stone-300 text-[10px] font-mono uppercase tracking-widest">Malibu · 2025</p>
                </div>
              </div>
            </motion.div>

            {/* Milestones — já na zona intermédia (bege escuro) */}
            <div className="space-y-2">
              {MILESTONES.map((m, idx) => (
                <motion.div key={m.year}
                  initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.15 + idx * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ x: 4, backgroundColor: 'rgba(255,99,33,0.06)' }}
                  className="flex gap-3 p-4 bg-white/60 backdrop-blur-sm border border-[#9b8f84]/25 hover:border-[#FF6321]/40 rounded-2xl transition-all duration-300">
                  <div className="mt-0.5 p-1.5 bg-[#FF6321]/12 border border-[#FF6321]/25 text-[#FF6321] rounded-lg flex-shrink-0">
                    {m.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] font-mono text-[#FF6321] font-bold tracking-widest">{m.year}</span>
                      <span className="text-[10px] font-mono text-[#9b8f84]">·</span>
                      <span className="text-[10px] font-mono text-[#4a3f38] uppercase tracking-widest font-semibold">{m.title}</span>
                    </div>
                    <p className="text-[#4a3f38] text-xs font-light leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════
            GALLERY — zona de transição bege→escuro
            Fundo semi-transparente escuro para os cards ficarem
            a flutuar sobre o degradê
        ══════════════════════════════════════════════════ */}
        <div className="relative px-6 sm:px-14 lg:px-24 py-24 max-w-7xl mx-auto">
          <div className="absolute bottom-0 left-6 right-6 sm:left-14 sm:right-14 lg:left-24 lg:right-24 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          {/* Header */}
          <div className="flex items-end justify-between mb-12">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#FF6321] font-bold block mb-2">Arquivo Visual</span>
              <h3 className="text-3xl sm:text-4xl font-serif font-black italic text-white uppercase tracking-tight drop-shadow">
                Galeria
              </h3>
            </motion.div>
            <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="text-[10px] font-mono text-stone-300 uppercase tracking-widest hidden sm:block">
              {GALLERY_FULL.length} fotos · clica para ampliar
            </motion.span>
          </div>

          {/* Bento grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 auto-rows-[240px]">
            <GalleryCard src="/images/josslyn_7.jpg" label="JOSSLYN · Studio" tag="Portrait" idx={6} className="row-span-2" objectPos="object-[50%_20%]" openLightbox={openLightbox} delay={0} />
            <GalleryCard src="/images/josslyn_8.jpg" label="JOSSLYN · Gaze"   tag="Editorial" idx={7} className="" objectPos="object-top" openLightbox={openLightbox} delay={0.08} />
            <GalleryCard src="/images/josslyn_9.jpg" label="JOSSLYN · Attitude" tag="Campaign" idx={8} className="" objectPos="object-center" openLightbox={openLightbox} delay={0.14} />
            <GalleryCard src="/images/josslyn_1.jpg" label="JOSSLYN · Malibu" tag="Studio"   idx={0} className="col-span-2" objectPos="object-top" openLightbox={openLightbox} delay={0.2} />
            <GalleryCard src="/images/josslyn_5.jpg" label="JOSSLYN · Movement" tag="Dynamic" idx={4} className="col-span-2 lg:col-span-4" objectPos="object-center" openLightbox={openLightbox} delay={0.26} />
          </div>

          {/* Thumbnails */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.35 }}
            className="mt-3 grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-11 gap-2">
            {GALLERY_FULL.map((ph, i) => (
              <motion.div key={i} whileHover={{ scale: 1.08, y: -4 }}
                onClick={() => openLightbox(i)}
                className="relative aspect-square rounded-xl overflow-hidden cursor-pointer ring-1 ring-white/10 shadow-lg group">
                <img src={ph.src} alt={ph.label} loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <ArrowUpRight className="w-3 h-3 text-white" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ══════════════════════════════════════════════════
            COLLABORATIONS — zona escura final
        ══════════════════════════════════════════════════ */}
        <div className="px-6 sm:px-14 lg:px-24 py-20 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-white/10 p-8 sm:p-10"
            style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' }}>

            {/* Glow decorativo */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(255,99,33,0.12) 0%, transparent 70%)' }} />

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-8">
              <div className="flex-shrink-0">
                <span className="text-[10px] font-mono text-stone-400 uppercase tracking-[0.3em] block mb-2">Colaborações</span>
                <h4 className="text-2xl font-serif font-black italic text-white uppercase tracking-tight">Artistas</h4>
              </div>
              <div className="flex flex-wrap gap-2 flex-1">
                {COLLABS.map(a => (
                  <motion.span key={a}
                    whileHover={{ scale: 1.06, y: -2, backgroundColor: 'rgba(255,99,33,0.15)' }}
                    className="px-3 py-1.5 text-[11px] font-mono text-stone-200 uppercase tracking-widest bg-white/8 border border-white/12 hover:border-[#FF6321]/50 rounded-full transition-all duration-300 cursor-default shadow-sm">
                    {a}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

      </section>
    </>
  );
}
