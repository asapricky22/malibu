import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StoryScroll from './components/StoryScroll';
import Collection from './components/Collection';
import Events from './components/Events';
import Music from './components/Music';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { Product, CartItem } from './types';
import { brandAmbientAudio } from './utils/audio';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [likedItems, setLikedItems] = useState<string[]>([]);
  const [activeSection, setActiveSection] = useState('hero');
  const [audioPlaying, setAudioPlaying] = useState(false);

  // Initialize and clean up Web Audio events
  useEffect(() => {
    // When window is blurred or backgrounded, gently pause background sound to save CPU/battery
    const handleVisibilityChange = () => {
      if (document.hidden && audioPlaying) {
        brandAmbientAudio.toggle();
        setAudioPlaying(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      brandAmbientAudio.destroy();
    };
  }, [audioPlaying]);

  // Section observer to update navigation indicators dynamically as user scrolls
  useEffect(() => {
    const sections = ['hero', 'sobre', 'colecao', 'eventos', 'musica', 'contacto'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180; // Offset for header padding
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleAudio = () => {
    const isPlaying = brandAmbientAudio.toggle();
    setAudioPlaying(isPlaying);
  };

  const handleAddToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const exists = prev.find(
        (item) => item.product.id === product.id && item.selectedSize === size
      );
      if (exists) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, selectedSize: size, quantity: 1 }];
    });
  };

  const handleUpdateCartQty = (productId: string, size: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveFromCart(productId, size);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedSize === size
          ? { ...item, quantity: qty }
          : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.selectedSize === size)
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleLike = (id: string) => {
    setLikedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNavigateToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] font-sans text-[#1A1A1A] antialiased selection:bg-[#FF6321] selection:text-white relative">
      
      {/* Visual Texture Overlay for Sandpaper Feel */}
      <div className="sandpaper-grain pointer-events-none" />

      {/* Atmospheric Blur Spots representing sand and titanium-luxury slate colors */}
      <div className="absolute inset-x-0 top-0 h-full overflow-hidden pointer-events-none z-0 opacity-40">
        <div className="absolute top-[-100px] right-[-10%] w-[600px] h-[600px] bg-[#DCD6CD] rounded-full blur-[140px] opacity-20"></div>
        <div className="absolute top-[25%] left-[-10%] w-[500px] h-[500px] bg-[#C8C2B7] rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute top-[60%] right-[-10%] w-[700px] h-[700px] bg-[#DDD9D4] rounded-full blur-[150px] opacity-15"></div>
        <div className="absolute bottom-[2%] left-[-5%] w-[600px] h-[600px] bg-[#C1BAB0] rounded-full blur-[130px] opacity-15"></div>
      </div>

      {/* Dynamic top-edge minimalist navigation */}
      <Header
        cart={cart}
        likedItemsCount={likedItems.length}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromCart={handleRemoveFromCart}
        activeSection={activeSection}
        onNavigate={handleNavigateToSection}
        onClearCart={handleClearCart}
      />

      {/* Main Sections Body */}
      <main className="w-full">
        
        {/* Cinematic reveal entrance landing */}
        <Hero 
          onExplore={() => handleNavigateToSection('colecao')} 
          audioPlaying={audioPlaying}
          onToggleAudio={handleToggleAudio}
        />

        {/* Narrative fixed logo story crossfade */}
        <StoryScroll />

        {/* Streetwear shop presentation */}
        <Collection 
          onAddToCart={handleAddToCart}
          likedItems={likedItems}
          onToggleLike={handleToggleLike}
        />

        {/* Live tour shows ticket booking terminal */}
        <Events />

        {/* Synth vinyl house beat visualizer */}
        <Music />

        {/* Backstory bento journal collage */}
        <About />

        {/* Contact form and autoreply simulator logs */}
        <Contact />

      </main>

      {/* Premium minimal footer branding standard */}
      <Footer />

    </div>
  );
}
