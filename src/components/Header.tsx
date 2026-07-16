import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Trash2, Heart, ShieldCheck, CreditCard, Sparkles, Check, ExternalLink } from 'lucide-react';
import { Product, CartItem } from '../types';
import { brandAmbientAudio } from '../utils/audio';
import { resolveImageUrl } from '../utils/supabase';
import { buildShopifyCartUrl } from './Collection';

interface HeaderProps {
  cart: CartItem[];
  likedItemsCount: number;
  onUpdateCartQty: (productId: string, size: string, qty: number) => void;
  onRemoveFromCart: (productId: string, size: string) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onClearCart: () => void;
}

export default function Header({ 
  cart, 
  likedItemsCount, 
  onUpdateCartQty, 
  onRemoveFromCart, 
  activeSection, 
  onNavigate,
  onClearCart
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  
  // Checkout flow states inside Cart Drawer
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'success'>('cart');
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Track page scroll to toggle background coloring of Header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  const handleOpenCart = () => {
    brandAmbientAudio.playGuitarSwell();
    setCartOpen(true);
    setCheckoutStep('cart');
  };

  const handleShopifyCheckout = () => {
    brandAmbientAudio.playGuitarSwell();
    setIsRedirecting(true);

    // Build Shopify cart items from the local cart
    const shopifyItems: { variantId: number; quantity: number }[] = [];
    for (const item of cart) {
      const variantId = item.product.shopifyVariants?.[item.selectedSize];
      if (variantId) {
        shopifyItems.push({ variantId, quantity: item.quantity });
      } else {
        // Fallback: open the product page on Shopify store if variant ID is unknown
        console.warn('No Shopify variant ID found for', item.product.name, item.selectedSize);
      }
    }

    if (shopifyItems.length > 0) {
      const shopifyUrl = buildShopifyCartUrl(shopifyItems);
      // Small delay for UX feedback, then redirect
      setTimeout(() => {
        window.open(shopifyUrl, '_blank', 'noopener,noreferrer');
        setIsRedirecting(false);
      }, 600);
    } else {
      setIsRedirecting(false);
      // Fallback: go to Shopify store homepage
      window.open('https://foxywear-store.myshopify.com', '_blank', 'noopener,noreferrer');
    }
  };

  const handleResetCheckout = () => {
    brandAmbientAudio.playGuitarSwell();
    onClearCart();
    setCartOpen(false);
    setCheckoutStep('cart');
  };

  return (
    <>
      {/* PERSISTENT ULTRA-LEVEL NAVIGATION HEADER */}
      <header className={`fixed top-0 inset-x-0 w-full z-45 transition-all duration-350 ${
        scrolled 
          ? 'bg-[#F5F2ED]/95 backdrop-blur-md border-b border-black/10 py-3.5 shadow-md' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo / Launcher Mark - Dynamic responsive sizing */}
          <button 
            onClick={() => handleLinkClick('hero')}
            className={`flex items-center gap-2 cursor-pointer group text-left transition-all duration-350 ${
              scrolled ? 'h-10 sm:h-12' : 'h-16 sm:h-20 lg:h-24'
            }`}
          >
            <img 
              src="/images/foxywear_logo.png" 
              alt="Foxywear Logo" 
              className={`h-full w-auto object-contain transition-all duration-350 group-hover:scale-105 ${
                scrolled ? 'invert-0' : 'invert brightness-[10]'
              }`}
            />
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6321] animate-pulse hidden sm:inline" />
          </button>

          {/* Core Desktop Navigation links: Apple-style floating glassmorphic island */}
          <nav className={`hidden md:flex items-center gap-7 text-[10px] font-sans tracking-[0.25em] font-bold uppercase transition-all duration-350 px-8 py-3 rounded-full border backdrop-blur-md ${
            scrolled 
              ? 'bg-black/5 text-[#1A1A1A]/85 border-black/5 shadow-sm' 
              : 'bg-white/10 text-white/95 border-white/10 shadow-lg'
          }`}>
            {['sobre', 'colecao', 'eventos', 'musica', 'contacto'].map((sec) => (
              <button
                key={sec}
                onClick={() => handleLinkClick(sec)}
                className={`transition-all duration-200 cursor-pointer hover:text-[#FF6321] relative pb-0.5 ${
                  activeSection === sec ? 'text-[#FF6321]' : ''
                }`}
              >
                {sec === 'colecao' 
                  ? 'Coleção' 
                  : sec === 'musica' 
                    ? 'Música' 
                    : sec === 'sobre' 
                      ? 'Foxywear Collection' 
                      : sec === 'eventos'
                        ? 'Eventos'
                        : sec === 'contacto'
                          ? 'Contacto'
                          : sec
                }
                {activeSection === sec && (
                  <motion.div 
                    layoutId="activeIndicator" 
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#FF6321] rounded"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Quick Access Actions (Cart, Whishlist, Burger) */}
          <div className={`flex items-center gap-4 transition-colors duration-350 ${
            scrolled ? 'text-[#1A1A1A]' : 'text-white'
          }`}>
            
            {/* Whishlist quick counter indicator */}
            {likedItemsCount > 0 && (
              <span className={`text-[10px] px-2.5 py-1 rounded-full border font-mono tracking-tight hidden sm:flex items-center gap-1.5 ${
                scrolled
                  ? 'bg-red-100 text-red-600 border-red-200'
                  : 'bg-red-500/20 text-red-300 border-red-500/30 backdrop-blur-sm'
              }`}>
                <Heart className="w-3 h-3 fill-current" /> {likedItemsCount} SAVED
              </span>
            )}

            {/* Shopping Bag Button Controls */}
            <button
              onClick={handleOpenCart}
              className={`p-2.5 border rounded-full transition relative cursor-pointer ${
                scrolled 
                  ? 'bg-white/70 text-[#1A1A1A] border-black/10 hover:bg-[#FF6321]/15' 
                  : 'bg-white/10 text-white border-white/20 hover:bg-[#FF6321]/30 backdrop-blur-sm shadow-md'
              }`}
              title="Sacola de Compras"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {totalItemsCount > 0 && (
                <span className={`absolute -top-1 -right-1 w-5 h-5 bg-[#FF6321] text-white rounded-full text-[9px] font-mono flex items-center justify-center border-2 animate-[bounce_1s_ease_1] ${
                  scrolled ? 'border-[#F5F2ED]' : 'border-[#1A1A1A]'
                }`}>
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Burger trigger */}
            <button
              onClick={() => { brandAmbientAudio.playGuitarSwell(); setMobileMenuOpen(!mobileMenuOpen); }}
              className="p-2 md:hidden hover:text-[#FF6321] transition cursor-pointer"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE COLLAPSIBLE OVERLAY NAVIGATION SCREEN */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[#F5F2ED]/98 backdrop-blur-md z-40 flex flex-col pt-24 px-8 space-y-8 select-none"
          >
            <div className="space-y-6 flex flex-col text-left text-2xl uppercase tracking-wider font-display font-medium text-[#1A1A1A]">
              {['sobre', 'colecao', 'eventos', 'musica', 'contacto'].map((sec, i) => (
                <button
                  key={sec}
                  onClick={() => handleLinkClick(sec)}
                  className="hover:text-[#FF6321] transition text-left cursor-pointer flex items-baseline gap-4 py-2 border-b border-black/5"
                >
                  <span className="text-[10px] font-mono text-stone-400">0{i+1}.</span>
                  <span>
                    {sec === 'colecao' 
                      ? 'Coleção' 
                      : sec === 'musica' 
                        ? 'Música' 
                        : sec === 'sobre' 
                          ? 'Foxywear Collection' 
                          : sec === 'eventos'
                            ? 'Eventos'
                            : sec === 'contacto'
                              ? 'Contacto'
                              : sec
                    }
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-8 text-stone-500 text-xs font-mono space-y-1.5 text-left border-t border-black/5">
              <span>CONTACTO COMERCIAL: FOXYWEAR90@GMAIL.COM</span>
              <span>© {new Date().getFullYear()} FOXYWEAR ESTÚDIO. DIREITOS RESERVADOS.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* E-COMMERCE SHOPPING BAG SLIDING DRAWER & CHECKOUT GATE */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end select-none">
            
            {/* Backdrop cover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { brandAmbientAudio.playGuitarSwell(); setCartOpen(false); }}
              className="absolute inset-0 bg-[#1A1A1A]/60 backdrop-blur-[2px]"
            />

            {/* Sliding Drawer body */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-md h-full bg-[#F5F2ED] text-[#1A1A1A] flex flex-col justify-between shadow-2xl relative z-10"
            >
              
              {/* Drawer Header specs */}
              <div className="p-6 border-b border-black/5 flex items-center justify-between bg-[#EAE7E2]">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#FF6321]" />
                  <span className="font-sans font-bold text-sm uppercase tracking-widest text-[#1A1A1A]">
                    Sacola de Compras ({totalItemsCount})
                  </span>
                </div>
                
                <button
                  onClick={() => { brandAmbientAudio.playGuitarSwell(); setCartOpen(false); }}
                  className="p-1 hover:bg-black/5 text-stone-500 rounded-full transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* STEPS DIVISION VIEW INSIDE SHOOPING BASKET */}
              <div className="flex-grow overflow-y-auto p-6 space-y-6">
                
                {/* 1. SHOPPING BAG EMPTY PANEL */}
                {cart.length === 0 && checkoutStep !== 'success' && (
                  <div className="h-full flex flex-col justify-center items-center text-center space-y-4 py-16">
                    <div className="p-4 bg-orange-50 rounded-full text-orange-550 border border-orange-250">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <h4 className="text-base font-bold text-stone-950 uppercase tracking-wide">Sua Sacola está vazia</h4>
                    <p className="text-stone-550 text-xs max-w-xs font-light leading-relaxed">
                      Parece que ainda não adicionou nenhum item da primeira coleção de t-shirts da Foxywear. Navegue abaixo e explore!
                    </p>
                    <button
                      onClick={() => { brandAmbientAudio.playGuitarSwell(); setCartOpen(false); onNavigate('colecao'); }}
                      className="py-2.5 px-6 bg-stone-900 rounded-lg text-white font-semibold text-xs tracking-wide uppercase shadow hover:bg-orange-550 transition cursor-pointer"
                    >
                      Ver Produto Coleção
                    </button>
                  </div>
                )}

                {/* 2. CHOOSE ACTIVE LIST FOR CART VIEW */}
                {cart.length > 0 && checkoutStep === 'cart' && (
                  <div className="space-y-4 divide-y divide-stone-100">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-stone-450 font-semibold mb-2">Itens Selecionados:</p>
                    {cart.map((item, idx) => (
                      <div key={`${item.product.id}-${item.selectedSize}`} className="flex gap-4 pt-4 first:pt-0">
                        <img
                          src={resolveImageUrl(item.product.images[0])}
                          alt={item.product.name}
                          className="w-16 h-20 rounded-lg object-cover border border-stone-200"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-grow text-left space-y-1 min-w-0">
                          <h5 className="text-xs font-bold text-stone-950 truncate">{item.product.name}</h5>
                          <p className="text-[10px] text-stone-550 uppercase font-mono">Tamanho: <strong className="text-stone-850 font-bold">{item.selectedSize}</strong></p>
                          <p className="text-xs font-semibold text-orange-550 font-display">{item.product.price},00€ EACH</p>
                          
                          {/* Quantity control button grids */}
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => { brandAmbientAudio.playGuitarSwell(); onUpdateCartQty(item.product.id, item.selectedSize, item.quantity - 1); }}
                              className="w-6 h-6 rounded bg-stone-100 font-bold hover:bg-stone-200 text-stone-600 text-xs flex items-center justify-center cursor-pointer"
                            >
                              -
                            </button>
                            <span className="text-xs font-mono w-5 text-center font-bold text-stone-800">{item.quantity}</span>
                            <button
                              onClick={() => { brandAmbientAudio.playGuitarSwell(); onUpdateCartQty(item.product.id, item.selectedSize, item.quantity + 1); }}
                              className="w-6 h-6 rounded bg-stone-100 font-bold hover:bg-stone-200 text-stone-600 text-xs flex items-center justify-center cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Trash handle can close out item */}
                        <button
                          onClick={() => { brandAmbientAudio.playGuitarSwell(); onRemoveFromCart(item.product.id, item.selectedSize); }}
                          className="p-1 hover:text-red-500 text-stone-400 self-start transition cursor-pointer"
                          title="Remover Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Shopify handles checkout — no local shipping form needed */}

              </div>

              {/* Drawer Footer total and checkout action indicators */}
              {cart.length > 0 && checkoutStep !== 'success' && (
                <div className="p-6 border-t border-stone-200 bg-stone-50 space-y-4">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between items-center font-medium text-stone-500">
                      <span>Subtotal Encomenda:</span>
                      <span className="font-bold text-stone-800">{cartSubtotal},00€</span>
                    </div>

                    <div className="flex justify-between items-center text-emerald-600 font-bold">
                      <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Entrega Expresso:</span>
                      <span>Grátis (0€)</span>
                    </div>

                    <div className="h-px bg-stone-200 my-2" />

                    <div className="flex justify-between items-baseline font-black">
                      <span className="text-stone-950">TOTAL:</span>
                      <span className="text-2xl font-display font-bold text-stone-900">{cartSubtotal},00€</span>
                    </div>
                  </div>

                  {checkoutStep === 'cart' && (
                    <>
                      <button
                        onClick={handleShopifyCheckout}
                        disabled={isRedirecting}
                        className="w-full py-4 font-black rounded-xl text-sm uppercase tracking-widest transition-all duration-300 cursor-pointer text-center flex items-center justify-center gap-2.5 shadow-lg disabled:opacity-70 relative overflow-hidden group"
                        style={{
                          background: 'linear-gradient(135deg, #FF6321 0%, #FF8C00 50%, #FF6321 100%)',
                          backgroundSize: '200% 200%',
                          boxShadow: '0 0 20px rgba(255,99,33,0.5), 0 4px 15px rgba(255,99,33,0.3)',
                          color: 'white',
                          animation: isRedirecting ? 'none' : 'orangeGlowPulse 2s ease-in-out infinite',
                        }}
                      >
                        <style>{`
                          @keyframes orangeGlowPulse {
                            0%, 100% { box-shadow: 0 0 20px rgba(255,99,33,0.5), 0 4px 15px rgba(255,99,33,0.3); }
                            50% { box-shadow: 0 0 35px rgba(255,99,33,0.8), 0 4px 25px rgba(255,140,0,0.5); }
                          }
                        `}</style>
                        {isRedirecting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            <span>A processar...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>Finalizar Compra</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                          </>
                        )}
                      </button>
                      <p className="text-[9px] text-center text-stone-400 font-mono flex items-center justify-center gap-1">
                        <span className="text-emerald-500">&#10003;</span> Checkout seguro via Shopify Payments
                      </p>
                    </>
                  )}
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
