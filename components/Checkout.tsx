
import React, { useState } from 'react';
import { CartItem } from '../types';
import { CreditCard, Wallet, QrCode, ArrowLeft, CheckCircle2, ShieldCheck, Loader2, Copy, MapPin, User, Phone } from 'lucide-react';
import { supabase } from '../supabaseClient';

interface CheckoutProps {
  items: CartItem[];
  onOrderComplete: () => void;
  onBack: () => void;
}

type PaymentMethod = 'credit' | 'debit' | 'pix';

export const Checkout: React.FC<CheckoutProps> = ({ items, onOrderComplete, onBack }) => {
  const [method, setMethod] = useState<PaymentMethod>('pix');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);
  
  // Estados para o formulário de entrega
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = 7.00;
  const total = subtotal + deliveryFee;

  const handleProcessPayment = async () => {
    if (!customerName || !customerPhone || !deliveryAddress) {
      alert('Por favor, preencha todos os dados de entrega.');
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Inserir o Pedido principal
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert([{
          customer_name: customerName,
          customer_phone: customerPhone,
          delivery_address: deliveryAddress,
          payment_method: method,
          subtotal: subtotal,
          delivery_fee: deliveryFee,
          total_amount: total,
          status: 'pendente'
        }])
        .select()
        .single();

      if (orderError) throw orderError;

      // 2. Preparar os itens do pedido
      const orderItems = items.map(item => ({
        order_id: orderData.id,
        menu_item_id: item.id,
        quantity: item.quantity,
        unit_price: item.price
      }));

      // 3. Inserir os itens do pedido
      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Sucesso!
      setIsProcessing(false);
      setIsFinished(true);
    } catch (error: any) {
      console.error('Erro ao processar pedido:', error.message);
      alert('Ocorreu um erro ao processar seu pedido. Tente novamente.');
      setIsProcessing(false);
    }
  };

  const copyPixKey = () => {
    navigator.clipboard.writeText('00020126330014br.gov.bcb.pix0111123456789015204000053039865802BR5913BRAGA DELIVERY6009SAO PAULO62070503***6304D65F');
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2000);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen pt-40 pb-24 bg-black flex items-center justify-center">
        <div className="max-w-md w-full px-4 text-center">
          <div className="mb-8 relative inline-block">
            <div className="absolute inset-0 bg-orange-600 blur-3xl opacity-20 animate-pulse"></div>
            <CheckCircle2 className="w-24 h-24 text-orange-500 relative z-10 mx-auto" strokeWidth={1} />
          </div>
          <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-4">
            Pedido Confirmado!
          </h2>
          <p className="text-zinc-500 mb-12 font-medium">
            Seu pedido já está em nossa cozinha. <br/>
            Prepare a mesa, em breve chegaremos!
          </p>
          <button 
            onClick={onOrderComplete}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest italic"
          >
            Voltar ao Início
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-40 pb-24 bg-black">
      <div className="max-w-6xl mx-auto px-4">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-zinc-500 hover:text-orange-500 transition-colors mb-12 uppercase text-[10px] font-black tracking-widest"
        >
          <ArrowLeft size={16} />
          <span>Voltar ao Cardápio</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7 space-y-12">
            {/* Seção 1: Entrega */}
            <section>
              <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-8 flex items-center space-x-3">
                <span className="text-orange-500">01.</span>
                <span>Dados de Entrega</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-zinc-600 text-[9px] font-black uppercase tracking-widest ml-1 flex items-center gap-2">
                    <User size={12} /> Nome Completo
                  </label>
                  <input 
                    type="text" 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-4 px-6 text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-zinc-600 text-[9px] font-black uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Phone size={12} /> WhatsApp
                  </label>
                  <input 
                    type="tel" 
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="(00) 00000-0000"
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-4 px-6 text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-zinc-600 text-[9px] font-black uppercase tracking-widest ml-1 flex items-center gap-2">
                    <MapPin size={12} /> Endereço Completo
                  </label>
                  <input 
                    type="text" 
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Rua, número, complemento e bairro"
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl py-4 px-6 text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50"
                  />
                </div>
              </div>
            </section>

            {/* Seção 2: Pagamento */}
            <section>
              <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-8 flex items-center space-x-3">
                <span className="text-orange-500">02.</span>
                <span>Pagamento</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <button 
                  onClick={() => setMethod('pix')}
                  className={`p-6 rounded-2xl border transition-all text-center flex flex-col items-center justify-center space-y-3 ${
                    method === 'pix' 
                      ? 'bg-orange-600/10 border-orange-500 text-orange-500' 
                      : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                  }`}
                >
                  <QrCode size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Pix</span>
                </button>

                <button 
                  onClick={() => setMethod('credit')}
                  className={`p-6 rounded-2xl border transition-all text-center flex flex-col items-center justify-center space-y-3 ${
                    method === 'credit' 
                      ? 'bg-orange-600/10 border-orange-500 text-orange-500' 
                      : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                  }`}
                >
                  <CreditCard size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Crédito</span>
                </button>

                <button 
                  onClick={() => setMethod('debit')}
                  className={`p-6 rounded-2xl border transition-all text-center flex flex-col items-center justify-center space-y-3 ${
                    method === 'debit' 
                      ? 'bg-orange-600/10 border-orange-500 text-orange-500' 
                      : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                  }`}
                >
                  <Wallet size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Débito</span>
                </button>
              </div>

              <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-3xl p-8">
                {method === 'pix' ? (
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-white p-4 rounded-2xl mb-6">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BRAGA_PIX_${total}`} 
                        alt="QR Code Pix"
                        className="w-32 h-32"
                      />
                    </div>
                    <p className="text-zinc-500 text-xs mb-6 max-w-xs">Pague via Pix para aprovação instantânea.</p>
                    <button 
                      onClick={copyPixKey}
                      className="flex items-center space-x-3 bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 rounded-xl transition-all"
                    >
                      <Copy size={16} className="text-orange-500" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{copiedPix ? 'Copiado!' : 'Copiar Código'}</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <input type="text" placeholder="Número do Cartão" className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 text-white text-sm" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="Validade" className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 text-white text-sm" />
                      <input type="text" placeholder="CVV" className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 text-white text-sm" />
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-zinc-900/20 border border-zinc-800/30 rounded-3xl p-8 sticky top-32">
              <h3 className="text-xl font-black text-white uppercase italic tracking-tighter mb-8">Seu Pedido</h3>
              
              <div className="space-y-4 mb-8">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="text-zinc-400">
                      <span className="text-orange-500 font-black mr-2">{item.quantity}x</span>
                      {item.name}
                    </div>
                    <span className="text-white font-bold">R$ {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-zinc-800">
                <div className="flex justify-between text-zinc-500 text-xs font-bold uppercase tracking-widest">
                  <span>Subtotal</span>
                  <span>R$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-500 text-xs font-bold uppercase tracking-widest">
                  <span>Entrega</span>
                  <span>R$ {deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white text-2xl font-black italic pt-4">
                  <span>TOTAL</span>
                  <span className="text-orange-500">R$ {total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleProcessPayment}
                disabled={isProcessing}
                className="w-full mt-10 bg-orange-600 hover:bg-orange-700 disabled:bg-zinc-800 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-orange-600/20 uppercase tracking-widest italic flex items-center justify-center space-x-3"
              >
                {isProcessing ? <><Loader2 className="animate-spin" size={20} /><span>Processando...</span></> : <span>Finalizar Pedido</span>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
