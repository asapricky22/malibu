import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Trash2, Heart, ShieldCheck, CreditCard, Sparkles, Check } from 'lucide-react';
import { Product, CartItem } from '../types';
import { brandAmbientAudio } from '../utils/audio';
import { resolveImageUrl } from '../utils/supabase';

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
  const [shippingName, setShippingName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingZip, setShippingZip] = useState('');
  const [paymentOption, setPaymentOption] = useState<'card' | 'mbway' | 'paypal'>('card');
  const [checkoutSerial, setCheckoutSerial] = useState('');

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

  const handleConfirmShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingName || !shippingAddress || !shippingCity || !shippingZip) return;
    brandAmbientAudio.playGuitarSwell();
    
    // Simulate order placement
    setCheckoutStep('success');
    setCheckoutSerial(`MLB-ORD-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const handleResetCheckout = () => {
    brandAmbientAudio.playGuitarSwell();
    onClearCart();
    setCartOpen(false);
    setCheckoutStep('cart');
    setShippingName('');
    setShippingAddress('');
    setShippingCity('');
    setShippingZip('');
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
          
          {/* Logo / Launcher Mark */}
          <button 
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-2 cursor-pointer group text-left"
          >
            <span className="text-2xl font-serif italic tracking-[0.1em] font-bold text-[#1A1A1A] transition duration-350 group-hover:text-[#FF6321]">
              MALIBU
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6321] animate-pulse hidden sm:inline" />
          </button>

          {/* Core Desktop Navigation links */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-sans tracking-[0.2em] font-medium uppercase text-[#1A1A1A]/85">
            {['sobre', 'colecao', 'eventos', 'musica', 'contacto'].map((sec) => (
              <button
                key={sec}
                onClick={() => handleLinkClick(sec)}
                className={`transition-all duration-200 cursor-pointer hover:text-[#FF6321] relative pb-1 ${
                  activeSection === sec ? 'text-[#FF6321] font-bold' : ''
                }`}
              >
                {sec === 'colecao' ? 'Coleção' : sec === 'musica' ? 'Música' : sec === 'sobre' ? 'Malibu Collection' : sec}
                {activeSection === sec && (
                  <motion.div 
                    layoutId="activeIndicator" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6321] rounded"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Quick Access Actions (Cart, Whishlist, Burger) */}
          <div className="flex items-center gap-4 text-[#1A1A1A]">
            
            {/* Whishlist quick counter indicator */}
            {likedItemsCount > 0 && (
              <span className="text-[10px] bg-red-100 text-red-600 px-2.5 py-1 rounded-full border border-red-200 font-mono tracking-tight hidden sm:flex items-center gap-1.5">
                <Heart className="w-3 h-3 fill-current" /> {likedItemsCount} SAVED
              </span>
            )}

            {/* Shopping Bag Button Controls */}
            <button
              onClick={handleOpenCart}
              className="p-2.5 bg-white/70 hover:bg-[#FF6321]/15 text-[#1A1A1A] border border-black/10 rounded-full transition relative cursor-pointer"
              title="Sacola de Compras"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FF6321] text-white rounded-full text-[9px] font-mono flex items-center justify-center border-2 border-[#F5F2ED] animate-[bounce_1s_ease_1]">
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
                  <span>{sec === 'colecao' ? 'Coleção' : sec === 'musica' ? 'Música' : sec === 'sobre' ? 'Malibu Collection' : sec}</span>
                </button>
              ))}
            </div>

            <div className="pt-8 text-stone-500 text-xs font-mono space-y-1.5 text-left border-t border-black/5">
              <span>CONTATO COMERCIAL: INFO@MALIBUSTUDIO.COM</span>
              <span>© {new Date().getFullYear()} MALIBU ESTÚDIO. DIREITOS RESERVADOS.</span>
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
                      Parece que ainda não adicionou nenhum item da primeira coleção de t-shirts da Malibu. Navegue abaixo e explore!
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

                {/* 3. CART SHIPPING DETAILS PANELFORM */}
                {cart.length > 0 && checkoutStep === 'shipping' && (
                  <form onSubmit={handleConfirmShipping} className="space-y-4 text-left">
                    <span className="text-[10px] font-mono tracking-widest text-stone-500 uppercase font-bold block mb-2">Informação de Envio e Pagamento</span>
                    
                    <div className="space-y-3">
                      <div>
                        <span className="text-[9px] font-mono text-stone-550 uppercase block mb-1">Nome Destinatário *</span>
                        <input
                          type="text"
                          required
                          placeholder="ex: Carlos Vasconcelos"
                          value={shippingName}
                          onChange={(e) => setShippingName(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-200 focus:border-stone-400 rounded-xl px-4 py-3 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <span className="text-[9px] font-mono text-stone-550 uppercase block mb-1">Endereço Residencial *</span>
                        <input
                          type="text"
                          required
                          placeholder="Rua, número e andar"
                          value={shippingAddress}
                          onChange={(e) => setShippingAddress(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-200 focus:border-stone-400 rounded-xl px-4 py-3 text-xs focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-[9px] font-mono text-stone-550 uppercase block mb-1">Cidade *</span>
                          <input
                            type="text"
                            required
                            placeholder="ex: Lisboa"
                            value={shippingCity}
                            onChange={(e) => setShippingCity(e.target.value)}
                            className="w-full bg-stone-50 border border-stone-200 focus:border-stone-400 rounded-xl px-4 py-3 text-xs focus:outline-none"
                          />
                        </div>
                        <div>
                          <span className="text-[9px] font-mono text-stone-550 uppercase block mb-1">Código Postal *</span>
                          <input
                            type="text"
                            required
                            placeholder="ex: 1000-001"
                            value={shippingZip}
                            onChange={(e) => setShippingZip(e.target.value)}
                            className="w-full bg-stone-50 border border-stone-200 focus:border-stone-400 rounded-xl px-4 py-3 text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Method Payment choice grids */}
                    <div className="pt-2 space-y-2">
                      <span className="text-[9px] font-mono text-stone-550 uppercase block mb-1.5">Canal de Pagamento</span>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => { brandAmbientAudio.playGuitarSwell(); setPaymentOption('card'); }}
                          className={`p-3.5 rounded-xl border text-center text-xs font-semibold transition cursor-pointer flex flex-col items-center gap-1 ${
                            paymentOption === 'card' ? 'bg-stone-900 text-white border-stone-900 shadow' : 'bg-stone-50 border-stone-200 hover:border-stone-350 text-stone-700'
                          }`}
                        >
                          <CreditCard className="w-4 h-4" /> Card
                        </button>
                        <button
                          type="button"
                          onClick={() => { brandAmbientAudio.playGuitarSwell(); setPaymentOption('mbway'); }}
                          className={`p-3.5 rounded-xl border text-center text-xs font-semibold transition cursor-pointer flex flex-col items-center gap-1 ${
                            paymentOption === 'mbway' ? 'bg-stone-900 text-white border-stone-900 shadow' : 'bg-stone-50 border-stone-200 hover:border-stone-350 text-stone-700'
                          }`}
                        >
                          <ShoppingBag className="w-4 h-4" /> MBWay
                        </button>
                        <button
                          type="button"
                          onClick={() => { brandAmbientAudio.playGuitarSwell(); setPaymentOption('paypal'); }}
                          className={`p-3.5 rounded-xl border text-center text-xs font-semibold transition cursor-pointer flex flex-col items-center gap-1 ${
                            paymentOption === 'paypal' ? 'bg-stone-900 text-white border-stone-900 shadow' : 'bg-stone-50 border-stone-200 hover:border-stone-350 text-stone-700'
                          }`}
                        >
                          <Trash2 className="w-4 h-4" /> PayPal
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-orange-650 text-white font-bold rounded-xl text-xs uppercase tracking-widest shadow hover:scale-[1.01] active:scale-[0.99] transition duration-300 cursor-pointer mt-4"
                    >
                      Finalizar Compra ({cartSubtotal}€)
                    </button>
                  </form>
                )}

                {/* 4. CHECKOUT SUCCESS SCREEN PASS BOARD */}
                {checkoutStep === 'success' && (
                  <div className="h-full flex flex-col justify-center items-center text-center space-y-6 py-8">
                    <div className="w-16 h-16 bg-emerald-50 rounded-full border border-emerald-200 flex items-center justify-center text-emerald-600 animate-pulse">
                      <Check className="w-8 h-8" />
                    </div>

                    <div className="space-y-2 text-left bg-stone-50 p-5 rounded-2xl border border-stone-150">
                      <h4 className="text-base font-bold text-center text-stone-950 uppercase tracking-wide">Encomenda Efetuada!</h4>
                      <p className="text-stone-550 text-xxs leading-relaxed font-light mt-1">
                        Sua ordem foi processada e está agendada para envio internacional expresso grátis de alfândega.
                      </p>
                      
                      <div className="border-t border-stone-200 pt-3 mt-3 grid grid-cols-2 gap-2 text-xxs font-mono text-stone-500">
                        <div>
                          <span>ID Compra</span>
                          <span className="block font-bold text-stone-850 mt-0.5">{checkoutSerial}</span>
                        </div>
                        <div>
                          <span>Destinatário</span>
                          <span className="block font-bold text-stone-850 mt-0.5 truncate">{shippingName}</span>
                        </div>
                        <div className="col-span-2">
                          <span>Endereço de Entrega</span>
                          <span className="block font-bold text-stone-850 mt-0.5">{shippingAddress}, {shippingCity} ({shippingZip})</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleResetCheckout}
                      className="py-3 px-8 bg-stone-900 hover:bg-orange-550 hover:shadow-lg text-white rounded-xl font-bold tracking-widest uppercase text-xs transition duration-300 cursor-pointer"
                    >
                      Agradecemos a Preferência!
                    </button>
                  </div>
                )}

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
                    <button
                      onClick={() => { brandAmbientAudio.playGuitarSwell(); setCheckoutStep('shipping'); }}
                      className="w-full py-3.5 bg-stone-950 hover:bg-orange-550 text-white font-bold rounded-xl text-xs uppercase tracking-widest transition duration-300 cursor-pointer text-center flex items-center justify-center gap-2 shadow"
                    >
                      Proceder para Checkout <Sparkles className="w-4 h-4 text-orange-400 animate-pulse" />
                    </button>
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
