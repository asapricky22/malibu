import { Sparkles, Music, Youtube, Hash, HelpCircle } from 'lucide-react';
import { brandAmbientAudio } from '../utils/audio';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = () => {
    brandAmbientAudio.playGuitarSwell();
  };

  return (
    <footer className="bg-[#0D0D0D] text-white border-t border-black/5 py-16 px-6 sm:px-12 lg:px-24 select-none relative z-10 w-full">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start text-left">
        
        {/* Brand identity column (5 cols) */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex items-center gap-2 h-14 sm:h-18 lg:h-20">
            <img 
              src="/images/foxywear_logo.png" 
              alt="Foxywear Logo" 
              className="h-full w-auto object-contain brightness-0 invert" 
            />
            <span className="h-2 w-2 rounded-full bg-[#FF6321]" />
          </div>

          <p className="text-stone-400 text-xs font-light leading-relaxed max-w-sm hidden sm:block">
            Um estúdio multidisciplinar focado na fusão inteligente de minimalismo streetwear de luxo, acordes costeiros progressivos e design baseado em texturas da areia.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a 
              href="#musica" 
              onClick={handleLinkClick}
              className="p-2 border border-stone-850 hover:border-[#FF6321]/40 hover:bg-[#FF6321]/5 text-stone-400 hover:text-[#FF6321] rounded-lg transition duration-350"
              title="Instagram"
            >
              <Hash className="w-4 h-4" />
            </a>
            <a 
              href="#musica" 
              onClick={handleLinkClick}
              className="p-2 border border-stone-850 hover:border-[#FF6321]/40 hover:bg-[#FF6321]/5 text-stone-400 hover:text-[#FF6321] rounded-lg transition duration-350"
              title="Soundcloud"
            >
              <Music className="w-4 h-4" />
            </a>
            <a 
              href="#musica" 
              onClick={handleLinkClick}
              className="p-2 border border-stone-850 hover:border-[#FF6321]/40 hover:bg-[#FF6321]/5 text-stone-400 hover:text-[#FF6321] rounded-lg transition duration-350"
              title="Youtube"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links section 1 (4 cols) */}
        <div className="md:col-span-4 space-y-4 text-xs font-mono">
          <h4 className="text-[#FF6321] uppercase font-bold tracking-widest text-[10px]">Apoio ao Cliente</h4>
          <ul className="space-y-3.5 text-stone-400 font-semibold">
            <li>
              <a href="#colecao" onClick={handleLinkClick} className="hover:text-[#FF6321] transition hover:underline">Guia de Lavagem de Alta Peça</a>
            </li>
            <li>
              <a href="#colecao" onClick={handleLinkClick} className="hover:text-[#FF6321] transition hover:underline">Trocas &amp; Devoluções Internacionais</a>
            </li>
            <li>
              <a href="#eventos" onClick={handleLinkClick} className="hover:text-[#FF6321] transition hover:underline">Termos &amp; Condições da Bilheteira de Praia</a>
            </li>
            <li>
              <a href="#sobre" onClick={handleLinkClick} className="hover:text-[#FF6321] transition hover:underline">Padrão de Algodão GOTS-100</a>
            </li>
          </ul>
        </div>

        {/* Links section 2 (3 cols) */}
        <div className="md:col-span-3 space-y-4 text-xs font-mono">
          <h4 className="text-stone-400 uppercase font-bold tracking-widest text-[10px]">Especificações de Lote</h4>
          <p className="text-stone-550 text-[10px] leading-relaxed font-bold">
            LOT: MLB-SS26_ED01<br />
            FABRIC: Off-White organic 280g cotton<br />
            SWELL COORD: 34.0259° N, 118.7798° W<br />
            STATUS: ACTIVE FM 104.5
          </p>
        </div>

      </div>

      <div className="h-px bg-white/5 my-12 max-w-7xl mx-auto" />

      {/* Sub-footer copyright and credentials */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-left">
        <p className="text-[10px] font-mono text-stone-500 font-medium">
          © {currentYear} Foxywear Estúdio Inc. Desenvolvido para lançamento de identidade visual. Todos os direitos reservados.
        </p>

        <span className="text-[9px] font-mono text-stone-500 flex items-center gap-1 font-bold">
          <Sparkles className="w-3 h-3 text-[#FF6321]" /> Crafted under high-sartorial standards.
        </span>
      </div>

    </footer>
  );
}
