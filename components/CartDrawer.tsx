
import React from 'react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove,
  onCheckout 
}) => {
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = items.length > 0 ? 7.00 : 0;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-zinc-950 shadow-2xl flex flex-col border-l border-zinc-800">
          <div className="flex items-center justify-between p-6 border-b border-zinc-800">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="text-orange-500" />
              <h2 className="text-xl font-black uppercase italic tracking-tighter">Seu Pedido</h2>
            </div>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-700">
                  <ShoppingBag size={40} />
                </div>
                <p className="text-gray-500 font-medium">Seu carrinho está vazio.</p>
                <button 
                  onClick={onClose}
                  className="text-orange-500 font-bold uppercase text-sm hover:underline"
                >
                  Bora pedir algo?
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex space-x-4 p-4 bg-zinc-900/40 rounded-2xl border border-zinc-800/50 group">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-20 h-20 object-cover rounded-xl" 
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-white uppercase italic text-sm">{item.name}</h4>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-zinc-600 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-orange-500 font-black text-sm mt-1">R$ {item.price.toFixed(2)}</p>
                    
                    <div className="flex items-center space-x-3 mt-3">
                      <div className="flex items-center bg-black rounded-lg border border-zinc-800">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 px-2 text-gray-400 hover:text-white transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-black w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 px-2 text-gray-400 hover:text-white transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-6 bg-zinc-900/80 border-t border-zinc-800 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-gray-400 text-sm">
                  <span>Subtotal</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400 text-sm">
                  <span>Taxa de Entrega</span>
                  <span>R$ {deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white text-xl font-black italic pt-2 border-t border-zinc-800">
                  <span>TOTAL</span>
                  <span className="text-orange-500">R$ {(total + deliveryFee).toFixed(2)}</span>
                </div>
              </div>
              
              <button 
                onClick={onCheckout}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-5 rounded-xl transition-all shadow-lg shadow-orange-600/20 uppercase tracking-widest italic"
              >
                Finalizar Pedido
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
