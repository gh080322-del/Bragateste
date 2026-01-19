
import React, { useState, useCallback, useEffect } from 'react';
import { AppRoute, MenuItem, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuGrid } from './components/MenuGrid';
import { History } from './components/History';
import { Contact } from './components/Contact';
import { CartDrawer } from './components/CartDrawer';
import { BragaBranding } from './components/BragaBranding';
import { Checkout } from './components/Checkout';
import { Logo } from './components/Logo';
import { Auth } from './components/Auth';
import { supabase } from './supabaseClient';
import { Instagram, Facebook, Twitter, ArrowUpRight, Phone, LogOut } from 'lucide-react';

const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(AppRoute.HOME);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  // Monitorar estado da autenticação
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoadingAuth(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const addToCart = useCallback((item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  }, []);

  const handleCheckoutInitiation = () => {
    setIsCartOpen(false);
    setRoute(AppRoute.CHECKOUT);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderComplete = () => {
    setCart([]);
    setRoute(AppRoute.HOME);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (route) {
      case AppRoute.HOME:
        return (
          <>
            <Hero onOrderNow={() => setRoute(AppRoute.MENU)} />
            <div className="bg-black py-10">
              <History isCompact={true} />
            </div>
            <div className="bg-zinc-950 py-16 border-y border-zinc-900 overflow-hidden">
               <div className="flex space-x-12 animate-[scroll_40s_linear_infinite] whitespace-nowrap">
                  {[...Array(10)].map((_, i) => (
                    <span key={i} className="text-3xl md:text-6xl font-extrabold uppercase text-zinc-800/40 tracking-tight">
                      ENTREGA RÁPIDA <span className="text-orange-500/40">SABOR</span> QUALIDADE BRAGA
                    </span>
                  ))}
               </div>
            </div>
            <MenuGrid onAddToCart={addToCart} />
            <BragaBranding />
          </>
        );
      case AppRoute.MENU:
        return (
          <>
            <MenuGrid onAddToCart={addToCart} />
            <BragaBranding />
          </>
        );
      case AppRoute.HISTORY:
        return <History />;
      case AppRoute.CONTACT:
        return <Contact />;
      case AppRoute.CHECKOUT:
        return (
          <Checkout 
            items={cart} 
            onOrderComplete={handleOrderComplete}
            onBack={() => setRoute(AppRoute.MENU)}
          />
        );
      default:
        return <Hero onOrderNow={() => setRoute(AppRoute.MENU)} />;
    }
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center">
        <Logo className="w-12 h-12 mb-6 animate-pulse" />
        <div className="w-48 h-1 bg-zinc-900 rounded-full overflow-hidden">
          <div className="h-full bg-orange-600 animate-progress origin-left"></div>
        </div>
      </div>
    );
  }

  // Se não estiver logado, exibe apenas a tela de Auth
  if (!user) {
    return <Auth onSuccess={() => setRoute(AppRoute.HOME)} />;
  }

  return (
    <div className="min-h-screen bg-black selection:bg-orange-500 selection:text-white">
      <Navbar 
        currentRoute={route} 
        setRoute={setRoute} 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        toggleCart={() => setIsCartOpen(true)}
      />
      
      <main>
        {renderContent()}
      </main>

      <footer className="bg-black py-24 border-t border-zinc-900 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
            <div className="md:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-4 mb-8 group cursor-pointer" onClick={() => setRoute(AppRoute.HOME)}>
                  <div className="relative">
                    <div className="absolute inset-0 bg-orange-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <Logo className="relative z-10 w-14 h-14" />
                  </div>
                  <span className="text-5xl font-black text-white uppercase italic tracking-tighter">
                    BRAGA<span className="text-orange-500">.</span>
                  </span>
                </div>
                <p className="text-zinc-500 max-w-sm mb-12 leading-relaxed text-base font-medium">
                  Redefinindo o delivery premium através de sabores audaciosos e uma logística impecável.
                </p>
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-3 text-zinc-600 hover:text-red-500 transition-colors uppercase text-[10px] font-black tracking-widest"
                >
                  <LogOut size={14} />
                  <span>Sair da minha conta</span>
                </button>
              </div>
              
              <div className="mt-12">
                <h4 className="text-white font-black uppercase tracking-[0.3em] text-[10px] mb-6 italic opacity-50">Nos acompanhe</h4>
                <div className="flex items-center space-x-4">
                  <a href="#" className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-400 hover:bg-orange-600 hover:text-white transition-all shadow-lg"><Instagram size={24} /></a>
                  <a href="#" className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-400 hover:bg-orange-600 hover:text-white transition-all shadow-lg"><Facebook size={24} /></a>
                  <a href="#" className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-400 hover:bg-orange-600 hover:text-white transition-all shadow-lg"><Twitter size={24} /></a>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3">
              <h4 className="text-white font-black uppercase tracking-[0.3em] text-[11px] mb-12 italic relative inline-block">
                Links Úteis
                <span className="absolute -bottom-2 left-0 w-8 h-1 bg-orange-500 rounded-full"></span>
              </h4>
              <ul className="space-y-6">
                {[
                  { name: 'Início', route: AppRoute.HOME },
                  { name: 'Cardápio Digital', route: AppRoute.MENU },
                  { name: 'Nossa História', route: AppRoute.HISTORY },
                  { name: 'Fale Conosco', route: AppRoute.CONTACT }
                ].map((link) => (
                  <li key={link.name}>
                    <button onClick={() => setRoute(link.route)} className="group flex items-center text-zinc-400 hover:text-white transition-all">
                      <span className="text-sm font-bold uppercase tracking-widest">{link.name}</span>
                      <ArrowUpRight size={14} className="ml-2 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all text-orange-500" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="md:col-span-4">
              <h4 className="text-white font-black uppercase tracking-[0.3em] text-[11px] mb-12 italic relative inline-block">
                Atendimento
                <span className="absolute -bottom-2 left-0 w-8 h-1 bg-orange-500 rounded-full"></span>
              </h4>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-zinc-900 p-2 rounded-lg text-orange-500"><Phone size={18} /></div>
                  <div>
                    <span className="block text-zinc-600 text-[10px] font-black uppercase tracking-widest mb-1">Central Delivery</span>
                    <span className="text-white text-xl font-black italic hover:text-orange-500 cursor-pointer">(11) 4004-1234</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cart} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} onCheckout={handleCheckoutInitiation} />
      <style>{`
        @keyframes progress {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.7); }
          100% { transform: scaleX(1); }
        }
        .animate-progress {
          animation: progress 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
