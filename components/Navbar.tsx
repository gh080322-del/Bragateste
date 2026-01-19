
import React, { useEffect, useState } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { AppRoute } from '../types';
import { Logo } from './Logo';

interface NavbarProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
  cartCount: number;
  toggleCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, setRoute, cartCount, toggleCart }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isSplashing, setIsSplashing] = useState(false);

  const navItems = [
    { label: 'Início', route: AppRoute.HOME },
    { label: 'Cardápio', route: AppRoute.MENU },
    { label: 'Nossa História', route: AppRoute.HISTORY },
    { label: 'Contatos', route: AppRoute.CONTACT },
  ];

  useEffect(() => {
    const handleSplash = () => {
      setIsSplashing(true);
      setTimeout(() => setIsSplashing(false), 500);
    };

    window.addEventListener('cart-splash', handleSplash);
    return () => window.removeEventListener('cart-splash', handleSplash);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-orange-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => setRoute(AppRoute.HOME)}
          >
            <Logo className="w-10 h-10 group-hover:scale-110 transition-transform duration-500" />
            <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
              BRAGA<span className="text-orange-500">.</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.route}
                onClick={() => {
                  setRoute(item.route);
                  setIsOpen(false);
                }}
                className={`text-[10px] font-black tracking-[0.2em] uppercase transition-all ${
                  currentRoute === item.route ? 'text-orange-500 translate-y-[-2px]' : 'text-zinc-500 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button 
              id="cart-icon-desktop"
              onClick={toggleCart}
              className={`relative p-3 text-white bg-orange-600 rounded-2xl hover:bg-orange-700 transition-all active:scale-95 shadow-lg shadow-orange-600/20 ${
                isSplashing ? 'animate-cart-splash' : 'hover:scale-105'
              }`}
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-orange-600 text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-orange-600">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button 
              id="cart-icon-mobile" 
              onClick={toggleCart} 
              className={`relative p-2 text-orange-500 transition-all ${isSplashing ? 'animate-cart-splash' : ''}`}
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-white text-orange-600 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-orange-500">
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes cart-splash {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(249, 115, 22, 0); }
          50% { transform: scale(1.4); box-shadow: 0 0 20px 10px rgba(249, 115, 22, 0.4); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(249, 115, 22, 0); }
        }
        .animate-cart-splash {
          animation: cart-splash 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}</style>
    </nav>
  );
};
