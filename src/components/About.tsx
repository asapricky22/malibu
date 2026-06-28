import { motion } from 'motion/react';
import { Sunset, Compass, Eye, Sliders, Hash, Shield } from 'lucide-react';
import { brandAmbientAudio } from '../utils/audio';

const IDEALS = [
  {
    icon: <Sunset className="w-5 h-5 text-[#FF6321]" />,
    title: "Estética Costeira",
    description: "Inspirada nas falésias banhadas pelo sol e dunas douradas, a Malibu funde o calor orgânico da praia com a sobriedade das metrópoles."
  },
  {
    icon: <Compass className="w-5 h-5 text-[#FF6321]" />,
    title: "Modulabilidade Nómada",
    description: "Peças versáteis, feitas para transitar confortavelmente das areias quentes durante o dia para os eventos urbanos fechados de noite."
  },
  {
    icon: <Sliders className="w-5 h-5 text-[#FF6321]" />,
    title: "Artesanato Sintético",
    description: "Cada batida é refinada em sintetizadores analógicos clássicos; cada costura é pespontada manualmente sob controle industrial rigoroso."
  }
];

export default function About() {
  return (
    <section id="filosofia" className="py-24 px-4 sm:px-12 lg:px-24 bg-[#FAF8F5] text-[#1A1A1A] border-b border-black/5 overflow-hidden">
      
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Intro Grid Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 text-left space-y-3">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#FF6321] font-bold block">A Filosofia Malibu</span>
            <h2 className="text-2xl sm:text-5xl font-serif font-black italic text-[#1A1A1A] uppercase tracking-tight">
              Onde o Som Encontra a Fibra
            </h2>
            <div className="w-16 h-1 bg-[#FF6321] rounded" />
          </div>

          <p className="lg:col-span-5 text-stone-650 font-light text-sm sm:text-base leading-relaxed text-left hidden lg:block">
            Nascida como um estúdio criativo interdisciplinar, a Malibu desenvolve vestuário satori e design de áudio para expressar o mesmo sentimento: a elegância descomplicada do repouso e do movimento à beira-mar.
          </p>
        </div>

        {/* BENTO STORYTELLING COLLAGE BOXES */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          
          {/* Card 1: Artist profile summary */}
          <div className="md:col-span-2 bg-[#EAE7E2] rounded-2xl border border-black/5 p-8 sm:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-10 shadow-sm">
            <div className="relative group overflow-hidden rounded-xl bg-stone-50 w-full md:w-56 aspect-[3/4] flex-shrink-0 border border-stone-100">
              <img
                src="/src/assets/images/malibu_artist_look_1780414247305.png"
                alt="Artist Malibu portrait"
                className="w-full h-full object-cover grayscale brightness-95 group-hover:scale-102 group-hover:grayscale-0 transition duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-955/20 via-transparent pointer-events-none" />
            </div>

            <div className="space-y-4 text-left">
              <span className="text-[10px] uppercase font-mono text-stone-500 font-bold">O Criador por Trás do Conceito</span>
              <h3 className="text-2xl font-serif font-black italic text-[#1A1A1A] uppercase tracking-tight">
                Malibu (vocal &amp; satori)
              </h3>
              <p className="text-stone-705 font-light text-[11px] sm:text-sm leading-relaxed">
                Nascido no litoral atlântico, o produtor e estilista fundou a marca com uma meta clara: traduzir as frequências do deep-house melódico em vestuário de modelagem pesada. Para ele, uma t-shirt de caimento perfeito carrega o mesmo peso físico de um contrabaixo analógico afinado.
              </p>
              
              <blockquote className="border-l-2 border-[#FF6321] pl-4 py-1 italic text-stone-800 text-xs font-serif hidden sm:block">
                &ldquo;Buscamos a beleza no que é essencial. Na música, deixamos espaços vazios; no tecido, cortamos ornamentos desnecessários.&rdquo;
              </blockquote>
            </div>
          </div>

          {/* Card 2: Minimalist aesthetic concept */}
          <div className="bg-[#1A1A1A] text-white rounded-2xl p-8 flex flex-col justify-between shadow-xl relative overflow-hidden group border border-stone-850">
            <div className="absolute -right-24 -bottom-24 w-64 h-64 bg-[#FF6321]/10 rounded-full filter blur-[80px] pointer-events-none" />
            
            <div className="space-y-4 relative z-10 text-left">
              <div className="p-2.5 bg-[#FF6321]/10 border border-[#FF6321]/20 text-[#FF6321] rounded-lg inline-block">
                <Sunset className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-serif font-black italic text-white uppercase tracking-tight">Cores Naturais</h4>
              <p className="text-stone-400 font-light text-xs leading-relaxed">
                Nossa assinatura cromática brota da observação passiva do crepúsculo. O laranja pôr do sol se choca com areias bege, cremes off-white e o preto opaco do céu antes da noite ganhar forma.
              </p>
            </div>

            <div className="pt-6 border-t border-stone-800 flex justify-between items-center text-[10px] font-mono text-stone-500 uppercase">
              <span>Paleta Orgânica</span>
              <div className="flex gap-1.5 select-none">
                <div className="w-3.5 h-3.5 rounded-full bg-[#FF6321] border border-[#FF6321]/45" title="Sunset Orange" />
                <div className="w-3.5 h-3.5 rounded-full bg-stone-100 border border-stone-200" title="Off-White Creme" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#EAE7E2] border border-black/10" title="Sand Beige" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#0D0D0D] border border-stone-800" title="Midnight Black" />
              </div>
            </div>
          </div>

        </div>

        {/* INSPIRATIONS SPEC SEGMENT (4 divisions of elite reference points) */}
        <div className="space-y-8 pt-6 text-left">
          <div className="space-y-1.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h4 className="text-xs uppercase font-mono tracking-[0.2em] text-stone-500 font-bold">Inspirações e Padrões Fundadores</h4>
            <span className="text-[10px] text-stone-400 font-mono font-bold">ESTÉTICA RETRO-MODERNA</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IDEALS.map((ide, idx) => (
              <div
                key={idx}
                className="bg-[#EAE7E2]/50 hover:bg-[#EAE7E2] rounded-xl p-6 border border-black/5 transition duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="p-2 bg-white rounded-lg inline-block shadow-sm">
                    {ide.icon}
                  </div>
                  <h5 className="text-sm font-serif font-black italic text-[#1A1A1A] uppercase tracking-tight">
                    {ide.title}
                  </h5>
                  <p className="text-stone-650 text-xs font-light leading-relaxed hidden sm:block">
                    {ide.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Brutalist card reference */}
            <div className="bg-[#FF6321]/5 rounded-xl p-6 border border-[#FF6321]/15 flex flex-col justify-between hover:bg-[#FF6321]/10 transition duration-300 text-left">
              <div className="space-y-2">
                <span className="text-[9px] uppercase font-mono tracking-widest text-[#FF6321] font-semibold block">Selo de Auditoria</span>
                <h5 className="text-sm font-serif font-black italic text-[#1A1A1A] uppercase tracking-tight flex items-center gap-1">
                  Artesanal &amp; Eco <Shield className="w-4 h-4 text-[#FF6321]" />
                </h5>
                <p className="text-stone-705 text-xs font-light leading-relaxed hidden sm:block">
                  Colaboramos de forma exclusiva com costureiras artesanais de Portugal e Galiza, gerando empregabilidade consciente e pegada ecológica auditada.
                </p>
              </div>
              <span className="text-[9px] font-mono text-stone-550 uppercase tracking-wider block pt-2 font-bold">
                Certificação GOTS-100
              </span>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}
