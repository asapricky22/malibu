import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Check, ShieldCheck, Heart, ZoomIn, X, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { brandAmbientAudio } from '../utils/audio';
import { fetchProductsFromSupabase, resolveImageUrl } from '../utils/supabase';

/* ───────────────────────────────────────────────────────────── */

// Shopify store domain for checkout redirect
const SHOPIFY_DOMAIN = 'foxywear-store.myshopify.com';

/**
 * Build a Shopify /cart URL from an array of { variantId, quantity }
 * e.g. https://foxywear-store.myshopify.com/cart/53889111753070:1
 */
export function buildShopifyCartUrl(items: { variantId: number; quantity: number }[]): string {
  const pairs = items.map((i) => i.variantId + ':' + i.quantity).join(',');
  return 'https://' + SHOPIFY_DOMAIN + '/cart/' + pairs;
}

const PRODUCTS: Product[] = [
  {
    id: 'mlb-pdf-01',
    name: 'T-shirt Preto',
    price: 40,
    description:
      'A t-shirt preta essencial da coleção Foxywear SS26. Algodão premium de alta gramatura com estampa exclusiva Foxywear em relevo branco — o básico que não é básico.',
    details: [
      'Algodão Orgânico 280g/m² — toque e peso premium',
      'Tintura Preta Profunda com tratamento enzimático',
      'Estampa exclusiva Foxywear em relevo branco',
      'Modelagem Boxy Relaxed (corte streetwear contemporâneo)',
      'Gola canelada de 3cm para estética vintage',
      'Produzida sob padrões de comércio justo',
    ],
    materials: '100% Algodão Orgânico Penteado com Acabamento Enzimático.',
    images: [
      '/images/products/preto.jpeg',
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    shopifyVariants: {
      S: 53889111753070,
      M: 53889111785838,
      L: 53889111818606,
      XL: 53889111851374,
      '2XL': 53889111884142,
    },
  },
  {
    id: 'mlb-pdf-02',
    name: 'T-shirt Branco',
    price: 40,
    description:
      'A versão branca da nossa coleção de base. Algodão orgânico Off-White de alta gramatura com estampa Foxywear em relevo preto. Luminosa, clean, definitiva.',
    details: [
      'Algodão Orgânico 280g/m² cor Off-White natural',
      'Estampa exclusiva Foxywear em relevo preto',
      'Gola canelada premium de 3cm',
      'Modelagem Boxy Relaxed para uso streetwear',
      'Costuras reforçadas com pesponto duplo',
      'Edição limitada da coleção SS26',
    ],
    materials: '100% Algodão Orgânico Penteado, amaciado com Enzimas Naturais.',
    images: [
      '/images/products/branco.jpeg',
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    shopifyVariants: {
      S: 53889110376814,
      M: 53889110409582,
      L: 53889110442350,
      XL: 53889110475118,
      '2XL': 53889110507886,
    },
  },
  {
    id: 'mlb-pdf-03',
    name: 'T-shirt Bege',
    price: 40,
    description:
      'T-shirt bege em algodão orgânico natural. A cor que evoca as dunas da Foxywear — neutra, elegante e versátil. Combina com tudo, destaca-se sozinha.',
    details: [
      'Algodão Orgânico 280g/m² tom Areia/Bege natural',
      'Tintura ecológica no tom natural da areia',
      'Estampa Foxywear em relevo tonal',
      'Gola canelada com detalhe premium',
      'Modelagem Boxy Relaxed com ombros descaídos',
      'Algodão GOTS-100 certificado',
    ],
    materials: '100% Algodão Orgânico Penteado Natural, certificado GOTS.',
    images: [
      '/images/products/bege.jpeg',
      '/images/products/bege_1.jpeg',
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    shopifyVariants: {
      S: 54330253967726,
      M: 54330254000494,
      L: 54330254033262,
      XL: 54330254066030,
      '2XL': 54330254098798,
    },
  },
  {
    id: 'mlb-pdf-04',
    name: 'T-shirt Preto — Letras Coloridas',
    price: 40,
    description:
      'A edição mais ousada da coleção. Base preta com estampa de letras coloridas vibrantes. Um statement piece que combina atitude streetwear com a energia da Foxywear.',
    details: [
      'Algodão Penteado Pesado 300g/m² Preto Profundo',
      'Estampa de letras multicolor em seda e relevo',
      'Impressão de alta definição resistente à lavagem',
      'Gola alta de 3.2cm para look mais estruturado',
      'Modelagem Boxy oversize levemente wider',
      'Certificado ecológico de produção limpa',
    ],
    materials: '100% Algodão Orgânico Penteado Pesado com Acabamento Amaciado.',
    images: [
      '/images/products/preto_letras_coloridas.jpeg',
      '/images/products/preto_letras_coloridas_1.jpeg',
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    shopifyVariants: {
      S: 54330222477678,
      M: 54330222510446,
      L: 54330222543214,
      XL: 54330222575982,
      '2XL': 54330222608750,
    },
  },
  {
    id: 'mlb-pdf-05',
    name: 'T-shirt Branco — Letras Coloridas',
    price: 40,
    description:
      'A versão branca da edição especial com letras coloridas. Fundo Off-White com explosão de cor — para quem quer brilhar sem esforço nas ruas e na praia.',
    details: [
      'Algodão Orgânico 280g/m² Off-White',
      'Estampa de letras multicolor vibrante em seda',
      'Impressão premium resistente ao sol e lavagem',
      'Gola canelada clássica de 3cm',
      'Modelagem Boxy Relaxed com ombros descaídos',
      'Edição limitada da coleção de lançamento',
    ],
    materials: '100% Algodão Orgânico Penteado, amaciado com Enzimas Naturais.',
    images: [
      '/images/products/branco_letras_coloridas.jpeg',
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    shopifyVariants: {
      S: 54330240926062,
      M: 54330240958830,
      L: 54330240991598,
      XL: 54330241024366,
      '2XL': 54330241057134,
    },
  },
  {
    id: 'mlb-pdf-06',
    name: 'T-shirt Verde',
    price: 40,
    description:
      'Verde Foxywear — a cor do oceano à distância. T-shirt em algodão orgânico verde que capta a essência da natureza costeira e o espírito livre da marca.',
    details: [
      'Algodão Orgânico 280g/m² tingido a Verde Costeiro',
      'Estampa Foxywear em relevo Off-White contrastante',
      'Tintura ecológica com mordentes naturais',
      'Gola canelada de 3cm para look vintage',
      'Modelagem Boxy Relaxed contemporânea',
      'Produção sustentável, comércio justo',
    ],
    materials: '100% Algodão Orgânico Penteado Pré-encolhido, tintura ecológica.',
    images: [
      '/images/products/verde.jpeg',
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    shopifyVariants: {
      S: 54330187284846,
      M: 54330187317614,
      L: 54330187350382,
      XL: 54330187383150,
      '2XL': 54330187415918,
    },
  },
];

interface CollectionProps {
  onAddToCart: (product: Product, size: string) => void;
  likedItems: string[];
  onToggleLike: (id: string) => void;
}

/* ─────────────────────────────────────────────────────────────
   SUB-COMPONENT: FULLSCREEN PRODUCT SLIDE (SNAP CARD)
───────────────────────────────────────────────────────────── */
interface ProductSlideProps {
  key?: string;
  product: Product;
  bgColor: string;
  isDark: boolean;
  isLiked: boolean;
  onToggleLike: (id: string) => void;
  onAddToCart: (product: Product, size: string) => void;
  onZoom: () => void;
  isMobile: boolean;
}

function ProductSlide({
  product,
  bgColor,
  isDark,
  isLiked,
  onToggleLike,
  onAddToCart,
  onZoom,
  isMobile,
}: ProductSlideProps) {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product.sizes.includes(selectedSize)) {
      setSelectedSize(product.sizes[0] || 'M');
    }
  }, [product, selectedSize]);

  const handleAdd = () => {
    setIsAdding(true);
    brandAmbientAudio.playGuitarSwell();
    setTimeout(() => {
      onAddToCart(product, selectedSize);
      setIsAdding(false);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2200);
    }, 1000);
  };

  if (isMobile) {
    return (
      <div 
        className={`snap-card flex-shrink-0 w-screen h-dvh flex flex-col justify-between p-4 pt-16 pb-14 xs:p-6 xs:pt-20 xs:pb-16 relative transition-colors duration-700 ${bgColor}`}
      >
        {/* Mobile Slide Content */}
        <div className="flex-grow flex flex-col justify-between">
          {/* Header metadata */}
          <div>
            <span className={`block font-mono text-[9px] uppercase tracking-[0.25em] font-bold ${isDark ? 'text-white/60' : 'text-[#FF6321]'}`}>
              Coleção 01 / Premium Base
            </span>
          </div>

          {/* Centered Image */}
          <div className="relative flex-grow flex items-center justify-center my-2 min-h-[22vh] max-h-[30vh] xs:my-4 xs:min-h-[28vh] xs:max-h-[34vh]">
            <div className="h-full aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-black/5 bg-black/5 relative">
              <img
                src={resolveImageUrl(product.images[0])}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover select-none"
                draggable="false"
              />
              <button
                onClick={onZoom}
                className="absolute top-2 right-2 p-1.5 bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-white cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Product details and actions */}
          <div>
            <div className="flex justify-between items-baseline">
              <h3 className={`font-serif font-black italic text-base xs:text-lg uppercase leading-tight ${isDark ? 'text-white' : 'text-[#1A1A1A]'}`}>
                {product.name}
              </h3>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className={`text-base xs:text-lg font-serif font-black ${isDark ? 'text-white' : 'text-[#FF6321]'}`}>
                {product.price},00€
              </span>
              <span className={`text-[11px] line-through ${isDark ? 'text-white/40' : 'text-stone-400'}`}>
                85,00€
              </span>
            </div>

            {/* Sizes selector */}
            <div className="my-2 xs:my-3">
              <div className="flex gap-1 justify-between">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      brandAmbientAudio.playGuitarSwell();
                      setSelectedSize(size);
                    }}
                    className={`flex-grow py-1.5 text-[10px] xs:py-2.5 xs:text-xs font-bold rounded-lg border transition cursor-pointer ${
                      selectedSize === size
                        ? isDark
                          ? 'bg-white border-white text-[#FF6321] shadow'
                          : 'bg-[#1A1A1A] border-[#1A1A1A] text-white shadow'
                        : isDark
                          ? 'bg-white/10 border-white/20 text-white'
                          : 'bg-white border-stone-200 text-stone-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                disabled={isAdding}
                className={`flex-grow py-2.5 text-[10px] xs:py-3.5 xs:text-xs font-bold uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md cursor-pointer ${
                  justAdded
                    ? 'bg-emerald-600 text-white shadow-none'
                    : `orange-glow ${isDark ? 'bg-white text-[#FF6321]' : 'bg-[#1A1A1A] text-white'}`
                }`}
              >
                {isAdding ? (
                  <div className="w-3.5 h-3.5 border-2 rounded-full animate-spin border-t-transparent" />
                ) : justAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Adicionado!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" /> Adicionar ({selectedSize})
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  brandAmbientAudio.playGuitarSwell();
                  onToggleLike(product.id);
                }}
                className={`p-2.5 xs:p-3.5 rounded-xl border transition cursor-pointer ${
                  isLiked
                    ? 'bg-red-50 border-red-200 text-red-500 shadow'
                    : isDark
                      ? 'bg-white/10 border-white/20 text-white'
                      : 'bg-stone-50 border-stone-200 text-stone-400'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Desktop Card Layout
  return (
    <div 
      className={`snap-card flex-shrink-0 w-screen h-screen flex transition-colors duration-700 ${bgColor}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 w-full h-full">
        {/* Left Side: Campaign visual */}
        <div className="w-full h-full flex items-center justify-center p-12 lg:p-20">
          <div className="w-full h-full max-h-[70vh] rounded-3xl overflow-hidden shadow-2xl relative group bg-black/5">
            <img
              src={resolveImageUrl(product.images[0])}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out select-none"
              draggable="false"
            />
            <button
              onClick={onZoom}
              className={`absolute top-6 right-6 p-3 rounded-full border backdrop-blur-md transition duration-300 z-10 cursor-pointer ${
                isDark ? 'bg-white/10 border-white/20 text-white hover:bg-white/25' : 'bg-white/20 border-white/30 text-white hover:bg-white/40'
              }`}
            >
              <ZoomIn className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right Side: Specs info */}
        <div className="w-full h-full flex flex-col justify-center px-12 lg:px-20 text-left">
          <span className={`font-mono text-[10px] tracking-[0.3em] uppercase mb-4 ${isDark ? 'text-white/60' : 'text-[#FF6321]'}`}>
            Coleção 01 / Premium Base
          </span>
          <h2 className={`font-serif font-black italic text-4xl sm:text-5xl lg:text-6xl uppercase leading-[1.0] mb-4 ${isDark ? 'text-white' : 'text-[#1A1A1A]'}`}>
            {product.name}
          </h2>
          <p className={`text-sm font-light leading-relaxed mb-8 max-w-md ${isDark ? 'text-white/80' : 'text-stone-600'}`}>
            {product.description}
          </p>

          {/* Price details */}
          <div className="flex items-baseline gap-3 mb-8">
            <span className={`text-3xl font-serif font-black ${isDark ? 'text-white' : 'text-[#FF6321]'}`}>
              {product.price},00€
            </span>
            <span className={`text-base line-through ${isDark ? 'text-white/40' : 'text-stone-400'}`}>
              85,00€
            </span>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
              isDark ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-700'
            }`}>
              23% Off
            </span>
          </div>

          {/* Sizes */}
          <div className="mb-8 max-w-sm">
            <span className={`block text-[10px] font-mono uppercase tracking-widest mb-3 font-bold ${isDark ? 'text-white/70' : 'text-stone-500'}`}>
              Tamanho:
            </span>
            <div className="flex gap-2.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    brandAmbientAudio.playGuitarSwell();
                    setSelectedSize(size);
                  }}
                  className={`w-12 py-3.5 text-xs font-bold rounded-xl border transition-all duration-300 cursor-pointer ${
                    selectedSize === size
                      ? isDark
                        ? 'bg-white border-white text-[#FF6321] shadow-lg'
                        : 'bg-[#1A1A1A] border-[#1A1A1A] text-white shadow-lg'
                      : isDark
                        ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                        : 'bg-white border-stone-200 text-stone-700 hover:border-stone-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Purchase actions */}
          <div className="flex items-center gap-4 max-w-md">
            <button
              onClick={handleAdd}
              disabled={isAdding}
              className={`flex-grow py-4 text-xs font-bold uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer shadow-lg ${
                justAdded
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-none'
                  : `orange-glow ${isDark ? 'bg-white hover:bg-[#F5F2ED] text-[#FF6321]' : 'bg-[#1A1A1A] hover:bg-[#FF6321] text-white'}`
              }`}
            >
              {isAdding ? (
                <div className={`w-4 h-4 border-2 rounded-full animate-spin ${isDark && !justAdded ? 'border-[#FF6321]/30 border-t-[#FF6321]' : 'border-white/30 border-t-white'}`} />
              ) : justAdded ? (
                <>
                  <Check className="w-4 h-4" /> Adicionado!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Adicionar ao Carrinho ({selectedSize})
                </>
              )}
            </button>

            <button
              onClick={() => {
                brandAmbientAudio.playGuitarSwell();
                onToggleLike(product.id);
              }}
              className={`p-4 rounded-2xl border transition duration-300 cursor-pointer ${
                isLiked
                  ? 'bg-red-50 border-red-200 text-red-500 shadow-lg'
                  : isDark
                    ? 'bg-white/10 border-white/20 text-white hover:bg-white/25'
                    : 'bg-stone-50 border-stone-200 text-stone-400 hover:text-stone-700'
              }`}
              aria-label="Curtir produto"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────── */
export default function Collection({ onAddToCart, likedItems, onToggleLike }: CollectionProps) {
  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS);
  const snapContainerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomedProduct, setZoomedProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'care'>('details');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      const data = await fetchProductsFromSupabase();
      if (data && data.length > 0) {
        setProductsList(data);
      }
    }
    loadProducts();
  }, []);

  // Background colors cycling across the 6 products
  const cardBgs = [
    'bg-[#F5F2ED]',         // Preto — cream sand
    'bg-[#FAF8F4]',         // Branco — pure light
    'bg-[#E8DED1]',         // Bege — warm sand
    'bg-[#1A1A1A]',         // Preto com Letras — midnight
    'bg-[#FF6321]',         // Branco com Letras — sunset orange
    'bg-[#2D4A3E]',         // Verde — deep coastal green
  ];
  const isDarkFlags = [false, false, false, true, true, true];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Listen to mouse wheel scroll on desktop to map vertical scroll wheel to horizontal slide
  useEffect(() => {
    const container = snapContainerRef.current;
    if (!container || isMobile) return;

    const handleWheel = (e: WheelEvent) => {
      const isAtEnd = container.scrollLeft >= container.scrollWidth - container.clientWidth - 10;
      const isAtStart = container.scrollLeft <= 10;

      // Vertical down scroll shifts to next card if not at end
      if (e.deltaY > 0 && !isAtEnd) {
        e.preventDefault();
        container.scrollBy({ left: window.innerWidth, behavior: 'smooth' });
      }
      // Vertical up scroll shifts to previous card if not at start
      else if (e.deltaY < 0 && !isAtStart) {
        e.preventDefault();
        container.scrollBy({ left: -window.innerWidth, behavior: 'smooth' });
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [isMobile]);

  // Track scroll position to update active index dynamically
  const handleScroll = () => {
    const container = snapContainerRef.current;
    if (container) {
      const idx = Math.round(container.scrollLeft / window.innerWidth);
      if (idx !== activeIdx && idx >= 0 && idx < productsList.length) {
        setActiveIdx(idx);
      }
    }
  };

  const handleDotClick = (idx: number) => {
    setActiveIdx(idx);
    const container = snapContainerRef.current;
    if (container) {
      container.scrollTo({
        left: idx * window.innerWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleAddToCartFromModal = (product: Product, size: string) => {
    onAddToCart(product, size);
  };

  return (
    <>
      <section 
        id="colecao" 
        className="relative w-full h-dvh md:h-screen overflow-hidden select-none bg-[#F5F2ED]"
      >
        {/* CSS rules to clean scroll bars and define layout */}
        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .snap-card {
            scroll-snap-align: start;
            width: 100vw;
            height: 100dvh;
          }
          @media (min-width: 768px) {
            .snap-card {
              height: 100vh;
            }
          }
        `}</style>

        {/* SECTION HEADER FLOATING HUD (Always present) */}
        <div className="absolute top-8 left-6 sm:left-12 z-30 pointer-events-none hidden sm:flex flex-col">
          <span className={`block font-mono text-[9px] uppercase tracking-[0.3em] font-bold ${
            isDarkFlags[activeIdx] ? 'text-white/60' : 'text-[#FF6321]'
          }`}>
            Estúdio de Moda
          </span>
          <h2 className={`text-lg sm:text-2xl font-serif font-black italic uppercase mt-1 leading-tight ${
            isDarkFlags[activeIdx] ? 'text-white' : 'text-[#1A1A1A]'
          }`}>
            Primeira Geração
          </h2>
        </div>

        <div className="absolute top-8 right-6 sm:right-12 z-30 pointer-events-none hidden sm:flex items-center gap-1.5 text-[8px] font-mono uppercase tracking-widest">
          <span className={isDarkFlags[activeIdx] ? 'text-white/60' : 'text-[#1A1A1A]/40'}>
            Deslize horizontal ativo
          </span>
          <Sparkles className={`w-3.5 h-3.5 ${isDarkFlags[activeIdx] ? 'text-white/70 animate-pulse' : 'text-[#FF6321]'}`} />
        </div>

        {/* SNAP SLIDER TRACK */}
        <div
          ref={snapContainerRef}
          onScroll={handleScroll}
          className="scrollbar-hide flex overflow-x-auto w-full h-full relative"
          style={{
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            scrollBehavior: 'smooth',
          }}
        >
          {productsList.map((product, idx) => (
            <ProductSlide
              key={product.id}
              product={product}
              bgColor={cardBgs[idx % cardBgs.length]}
              isDark={isDarkFlags[idx % isDarkFlags.length]}
              isLiked={likedItems.includes(product.id)}
              onToggleLike={onToggleLike}
              onAddToCart={onAddToCart}
              onZoom={() => {
                brandAmbientAudio.playGuitarSwell();
                setZoomedProduct(product);
              }}
              isMobile={isMobile}
            />
          ))}
        </div>

        {/* DOTS PAGINATION HUD (Desktop/Mobile) */}
        <div className="absolute bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3.5 z-30">
          <span className={`text-[10px] font-mono font-bold tracking-widest mr-2 ${
            isDarkFlags[activeIdx % isDarkFlags.length] ? 'text-white/80' : 'text-[#1A1A1A]/80'
          }`}>
            {activeIdx + 1} <span className="opacity-20 mx-1">—</span> {productsList.length}
          </span>
          {productsList.map((_, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={idx}
                onClick={() => handleDotClick(idx)}
                className={`h-1.5 rounded-full cursor-pointer transition-all duration-500 ${
                  isActive
                    ? isDarkFlags[activeIdx % isDarkFlags.length]
                      ? 'w-7 bg-white'
                      : 'w-7 bg-[#FF6321]'
                    : isDarkFlags[activeIdx % isDarkFlags.length]
                      ? 'w-2.5 bg-white/30 hover:bg-white/60'
                      : 'w-2.5 bg-[#1A1A1A]/30 hover:bg-[#1A1A1A]/60'
                }`}
                aria-label={`Ir para produto ${idx + 1}`}
              />
            );
          })}
        </div>
      </section>

      {/* Detailed Lightbox Overlay */}
      <AnimatePresence>
        {zoomedProduct && (
          <DetailModal
            product={zoomedProduct}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onClose={() => setZoomedProduct(null)}
            onAddToCart={handleAddToCartFromModal}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────
   SUB-COMPONENT: DETAIL MODAL (LIGHTBOX + SIDEBAR)
───────────────────────────────────────────────────────────── */
interface DetailModalProps {
  product: Product;
  activeTab: 'details' | 'specs' | 'care';
  setActiveTab: (tab: 'details' | 'specs' | 'care') => void;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

function DetailModal({
  product,
  activeTab,
  setActiveTab,
  onClose,
  onAddToCart,
}: DetailModalProps) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    setIsAdding(true);
    brandAmbientAudio.playGuitarSwell();
    setTimeout(() => {
      onAddToCart(product, selectedSize);
      setIsAdding(false);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2200);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-10"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#F5F2ED] rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full h-[90vh] md:h-auto md:max-h-[85vh] flex flex-col md:flex-row relative text-[#1A1A1A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Side: Photo Frame */}
        <div className="w-full md:w-1/2 h-[35vh] md:h-auto bg-stone-200 relative">
          <img
            src={resolveImageUrl(product.images[0])}
            alt={product.name}
            className="w-full h-full object-cover select-none"
            draggable="false"
          />
        </div>

        {/* Right Side: Specs Sidebar */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto h-[55vh] md:h-auto">
          <div>
            <span className="block text-[8px] font-mono text-[#FF6321] uppercase tracking-[0.3em] font-bold">
              Collection 01 / Premium Base
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-black text-stone-900 mt-1 leading-tight uppercase">
              {product.name}
            </h3>

            {/* Price section */}
            <div className="flex items-baseline gap-2 mt-3 mb-5">
              <span className="text-2xl font-serif font-black text-[#FF6321]">
                {product.price},00€
              </span>
              <span className="text-sm text-stone-400 line-through">85,00€</span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full tracking-wide uppercase">
                23% Off
              </span>
            </div>

            {/* Tabs grid */}
            <div className="flex items-center gap-1 mb-4 border-b border-black/5 pb-2">
              {(['details', 'specs', 'care'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-grow py-2 text-[10px] font-mono font-bold uppercase tracking-wider rounded-lg transition cursor-pointer ${
                    activeTab === tab ? 'bg-[#FF6321] text-white' : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {tab === 'details' ? 'Detalhes' : tab === 'specs' ? 'Matéria' : 'Cuidado'}
                </button>
              ))}
            </div>

            {/* Tab text content */}
            <div className="min-h-[100px] mb-6">
              <AnimatePresence mode="wait">
                {activeTab === 'details' && (
                  <motion.ul
                    key="details"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="space-y-1.5"
                  >
                    {product.details.map((d, i) => (
                      <li key={i} className="text-xs text-stone-600 font-medium flex items-start gap-2">
                        <span className="text-[#FF6321] mt-0.5">—</span> {d}
                      </li>
                    ))}
                  </motion.ul>
                )}
                {activeTab === 'specs' && (
                  <motion.p
                    key="specs"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="text-xs text-stone-600 font-medium leading-relaxed"
                  >
                    {product.materials}
                  </motion.p>
                )}
                {activeTab === 'care' && (
                  <motion.p
                    key="care"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="text-xs text-stone-600 font-medium leading-relaxed"
                  >
                    Lavar virado do avesso em água fria (máx. 30ºC). Não usar secadora. Secar à sombra natural.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Size selector */}
            <div className="space-y-2 mb-6">
              <span className="block text-[10px] font-mono text-stone-500 uppercase tracking-widest font-bold">
                Tamanho:
              </span>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      brandAmbientAudio.playGuitarSwell();
                      setSelectedSize(size);
                    }}
                    className={`py-2 text-xs font-bold rounded-lg border transition-all duration-200 cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white shadow'
                        : 'bg-white border-stone-200 text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            {/* Purchase CTA */}
            <button
              onClick={handleAdd}
              disabled={isAdding}
              className={`w-full py-3.5 text-xs font-bold uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-md ${
                justAdded
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-none'
                  : 'orange-glow bg-[#1A1A1A] hover:bg-[#FF6321] text-white'
              }`}
            >
              {isAdding ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : justAdded ? (
                <>
                  <Check className="w-4 h-4" /> Adicionado!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Adicionar ao Carrinho
                </>
              )}
            </button>

            {/* Trust tags */}
            <div className="flex items-center justify-center gap-3 text-[9px] font-mono text-stone-500 pt-4 border-t border-black/5 mt-4">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FF6321]" /> Entrega Grátis PT & ES
              </span>
              <span className="text-stone-300">•</span>
              <span>Devolução 14 dias</span>
            </div>
          </div>
        </div>

        {/* Modal Dismiss */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-stone-200/50 hover:bg-stone-200 border border-stone-300/40 rounded-full text-stone-700 transition cursor-pointer"
          aria-label="Fechar janela"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </motion.div>
  );
}
