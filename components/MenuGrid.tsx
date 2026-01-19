
import React, { useEffect, useState, useCallback, useRef } from 'react';
import { MenuItem, CategoryData } from '../types';
import { Plus, Search, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { MENU_ITEMS, CATEGORIES } from '../constants';

interface MenuGridProps {
  onAddToCart: (item: MenuItem) => void;
}

interface FlyingItem {
  id: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  image: string;
}

export const MenuGrid: React.FC<MenuGridProps> = ({ onAddToCart }) => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const flyCounter = useRef(0);

  const useLocalData = useCallback(() => {
    setItems(MENU_ITEMS);
    setCategories(CATEGORIES.map((cat, index) => ({ id: String(index), name: cat })));
    setUsingFallback(true);
    setLoading(false);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const { data: cats, error: catError } = await supabase
          .from('categories')
          .select('*')
          .order('name');
        
        const { data: menuItems, error: itemError } = await supabase
          .from('menu_items')
          .select('*')
          .order('name');

        if (catError || itemError) {
          useLocalData();
          return;
        }

        if (cats && cats.length > 0 && menuItems && menuItems.length > 0) {
          setCategories(cats);
          setItems(menuItems);
          setUsingFallback(false);
          setLoading(false);
        } else {
          useLocalData();
        }
      } catch (error) {
        useLocalData();
      }
    };

    fetchData();
  }, [useLocalData]);

  const handleAddToCart = (e: React.MouseEvent, item: MenuItem) => {
    const btn = e.currentTarget as HTMLElement;
    const rect = btn.getBoundingClientRect();
    
    // Tenta encontrar o ícone do carrinho no desktop ou mobile
    const cartIcon = document.getElementById('cart-icon-desktop') || document.getElementById('cart-icon-mobile');
    const targetRect = cartIcon?.getBoundingClientRect();

    if (targetRect) {
      const newFlyItem: FlyingItem = {
        id: flyCounter.current++,
        startX: rect.left + rect.width / 2,
        startY: rect.top + rect.height / 2,
        targetX: targetRect.left + targetRect.width / 2,
        targetY: targetRect.top + targetRect.height / 2,
        image: item.image
      };
      
      setFlyingItems(prev => [...prev, newFlyItem]);
      
      // Aciona o splash na navbar um pouco antes de sumir
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('cart-splash'));
      }, 700);

      // Remove o item voador após a animação (800ms)
      setTimeout(() => {
        setFlyingItems(prev => prev.filter(fi => fi.id !== newFlyItem.id));
      }, 800);
    }

    onAddToCart(item);
  };

  const filteredItems = items.filter(item => {
    const matchesCategory = activeCategory === 'Todos' || item.category_name === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
        <p className="text-zinc-500 font-medium uppercase tracking-widest text-[10px]">Sincronizando Cardápio...</p>
      </div>
    );
  }

  return (
    <div className="py-24 bg-black min-h-screen relative">
      <div className="max-w-7xl mx-auto px-4">
        {usingFallback && (
          <div className="mb-8 p-4 bg-orange-500/5 border border-orange-500/10 rounded-xl flex items-center space-x-3 text-orange-500/80">
            <AlertCircle size={16} />
            <p className="text-[10px] font-bold uppercase tracking-widest">
              Visualização offline: Exibindo menu de reserva enquanto o servidor sincroniza.
            </p>
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase mb-4 italic tracking-tighter">
              Nosso <span className="text-orange-500 not-italic">Cardápio</span>
            </h2>
            <p className="text-gray-500 max-w-xl text-xs md:text-sm font-medium leading-relaxed">
              Seleção exclusiva de pratos preparados com ingredientes frescos e paixão pela gastronomia.
            </p>
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 w-4 h-4" />
            <input 
              type="text"
              placeholder="Pesquisar prato..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-3.5 pl-11 pr-4 text-white text-xs focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-zinc-700"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex overflow-x-auto pb-6 mb-8 space-x-3 no-scrollbar">
          <button
            onClick={() => setActiveCategory('Todos')}
            className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
              activeCategory === 'Todos' 
                ? 'bg-orange-600 border-orange-600 text-white shadow-lg shadow-orange-600/20' 
                : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-orange-500/50 hover:text-orange-500'
            }`}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
                activeCategory === cat.name 
                  ? 'bg-orange-600 border-orange-600 text-white shadow-lg shadow-orange-600/20' 
                  : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:border-orange-500/50 hover:text-orange-500'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="group bg-zinc-900/30 border border-zinc-800/50 rounded-2xl overflow-hidden hover:border-orange-500 hover:scale-[1.03] hover:shadow-2xl hover:shadow-orange-500/5 transition-all duration-500 flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-black/80 backdrop-blur-md text-orange-500 text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest border border-orange-500/20">
                    {item.category_name}
                  </span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-black text-white group-hover:text-orange-500 transition-colors uppercase italic tracking-tighter">
                    {item.name}
                  </h3>
                  <span className="text-lg font-black text-white whitespace-nowrap ml-4">
                    R$ {Number(item.price).toFixed(2)}
                  </span>
                </div>
                
                <p className="text-zinc-500 text-xs mb-8 flex-grow leading-relaxed font-medium">
                  {item.description}
                </p>
                
                <button 
                  onClick={(e) => handleAddToCart(e, item)}
                  className="w-full bg-zinc-800 text-white font-black py-4 rounded-xl flex items-center justify-center space-x-3 hover:bg-orange-600 transition-all text-[10px] uppercase tracking-[0.2em] italic shadow-lg active:scale-95"
                >
                  <Plus size={16} strokeWidth={3} />
                  <span>Adicionar</span>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-32 border border-dashed border-zinc-800 rounded-3xl">
            <p className="text-zinc-600 font-bold uppercase tracking-widest text-xs">Nenhum prato disponível nesta categoria.</p>
          </div>
        )}
      </div>

      {/* Flying Items Overlay */}
      {flyingItems.map(item => (
        <div
          key={item.id}
          className="fixed z-[100] pointer-events-none"
          style={{
            left: item.startX,
            top: item.startY,
            '--target-x': `${item.targetX - item.startX}px`,
            '--target-y': `${item.targetY - item.startY}px`,
          } as React.CSSProperties}
        >
          <div className="animate-fly-to-cart w-14 h-14 rounded-full overflow-hidden border-2 border-orange-500 shadow-2xl shadow-orange-500/60 ring-4 ring-orange-500/20">
            <img src={item.image} className="w-full h-full object-cover" alt="" />
          </div>
        </div>
      ))}

      <style>{`
        @keyframes fly-to-cart {
          0% {
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
            opacity: 1;
            filter: brightness(1.2) blur(0px);
          }
          20% {
            transform: translate(-50%, calc(-50% - 60px)) scale(1.2) rotate(-15deg);
            opacity: 1;
          }
          100% {
            transform: translate(calc(var(--target-x) - 50%), calc(var(--target-y) - 50%)) scale(0.1) rotate(720deg);
            opacity: 0;
            filter: brightness(2) blur(2px);
          }
        }
        .animate-fly-to-cart {
          animation: fly-to-cart 0.8s cubic-bezier(0.42, 0, 0.58, 1) forwards;
        }
      `}</style>
    </div>
  );
};
