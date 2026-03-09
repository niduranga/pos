import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../inventory/productSlice';
import { fetchCustomers } from '../crm/customerSlice';
import { processSale, resetCurrentSale } from './saleSlice';
import { 
  Search, ShoppingCart, Trash2, Plus, Minus, CreditCard, 
  Banknote, Scan, User, Layers, Calculator, Printer, CheckCircle 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Sales() {
  const dispatch = useDispatch();
  const { list: products, loading: pLoading } = useSelector((state) => state.products);
  const { list: customers } = useSelector((state) => state.customers);
  const { currentSale, loading: sLoading, error: sError } = useSelector((state) => state.sales);

  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [paidAmount, setPaidAmount] = useState(0);

  // HP Fields
  const [isHP, setIsHP] = useState(false);
  const [hpData, setHpData] = useState({
    down_payment: 0,
    interest_rate: 10,
    total_installments: 12,
  });

  const searchInputRef = useRef(null);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCustomers());
  }, [dispatch]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey && e.key === 's') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.altKey && e.key === 'c') {
        e.preventDefault();
        setCart([]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => {
        if (item.id === id) {
            const newQty = Math.max(0.1, item.quantity + delta);
            return { ...item, quantity: newQty };
        }
        return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0; // Configurable later
  const grandTotal = subtotal + tax;

  // HP Calculation
  const remainingAfterDown = grandTotal - hpData.down_payment;
  const interestAmount = remainingAfterDown * (hpData.interest_rate / 100);
  const totalHpAmount = remainingAfterDown + interestAmount;
  const installmentAmount = totalHpAmount / hpData.total_installments;

  const handleCheckout = () => {
    if (cart.length === 0) return alert('Cart is empty');
    
    const saleData = {
      warehouse_id: 1, // Default for now
      customer_id: selectedCustomer || null,
      items: cart.map(item => ({
        product_id: item.id,
        price: item.price,
        quantity: item.quantity
      })),
      total_amount: subtotal,
      tax_amount: tax,
      grand_total: isHP ? (parseFloat(hpData.down_payment) + totalHpAmount) : grandTotal,
      paid_amount: isHP ? hpData.down_payment : (paymentMethod === 'cash' ? paidAmount : grandTotal),
      payment_method: isHP ? 'hp' : paymentMethod,
      hp_data: isHP ? {
        down_payment: hpData.down_payment,
        interest_rate: hpData.interest_rate,
        total_installments: hpData.total_installments,
        installment_amount: installmentAmount,
        total_hp_amount: totalHpAmount
      } : null
    };

    dispatch(processSale(saleData)).then((res) => {
        if (!res.error) {
            setCart([]);
            setPaidAmount(0);
            setIsHP(false);
        }
    });
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 p-2 overflow-hidden">
      {/* Product Selection Area */}
      <div className="flex-1 flex flex-col space-y-4">
        <div className="flex items-center space-x-4">
          <div className="glass-card flex-1 bg-white/5 border-none px-4 py-3 flex items-center group focus-within:ring-2 ring-primary/30 transition-all">
             <Search className="text-white/20 mr-3 group-focus-within:text-primary-glow" size={20} />
             <input 
              ref={searchInputRef}
              type="text" 
              placeholder="Search products (Alt+S)..." 
              className="bg-transparent border-none outline-none text-white w-full placeholder:text-white/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
             />
             <Scan className="text-white/20 ml-3" size={20} />
          </div>
          <select 
            className="glass-card bg-white/5 border-none px-4 py-3 text-white outline-none cursor-pointer"
            value={selectedCustomer}
            onChange={(e) => setSelectedCustomer(e.target.value)}
          >
            <option value="" className="bg-surface">Walk-in Customer</option>
            {customers.map(c => <option key={c.id} value={c.id} className="bg-surface">{c.name}</option>)}
          </select>
        </div>

        {/* Categories Grid (Quick Filters) */}
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
            {['All', 'Electronics', 'Phones', 'Hardware', 'Services'].map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 rounded-xl transition-all whitespace-nowrap ${selectedCategory === cat ? 'bg-primary shadow-neon-primary' : 'glass bg-white/5 text-white/40 hover:text-white'}`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pr-2 custom-scrollbar">
          {pLoading ? (
            Array(8).fill(0).map((_, i) => (
                <div key={i} className="glass-card h-48 animate-pulse bg-white/5 border-none" />
            ))
          ) : filteredProducts.map((p) => (
            <motion.div 
                layout
                key={p.id}
                onClick={() => addToCart(p)}
                className="glass-card p-4 group cursor-pointer hover:bg-white/10 transition-all h-fit"
            >
                <div className="relative h-24 mb-3 rounded-lg bg-black/20 flex items-center justify-center overflow-hidden">
                    <Layers size={32} className="text-white/10 group-hover:scale-110 transition-transform" />
                    {p.image && <img src={p.image} className="absolute inset-0 w-full h-full object-cover" />}
                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-primary/80 blur-0 rounded text-[10px] uppercase font-bold">Qty: {p.quantity}</div>
                </div>
                <h4 className="font-bold text-sm line-clamp-2">{p.name}</h4>
                <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-white/30 font-mono">{p.code}</span>
                    <span className="text-primary-glow font-black">${p.price}</span>
                </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Cart & Checkout Area */}
      <div className="w-full md:w-[400px] flex flex-col glass bg-white/5 border-white/5 p-6 h-full relative overflow-hidden">
         <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold flex items-center">
                <ShoppingCart className="mr-2 text-primary" /> Current Order
            </h3>
            <span className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full font-bold">{cart.length} items</span>
         </div>

         <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            <AnimatePresence>
                {cart.length > 0 ? cart.map((item) => (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        key={item.id}
                        className="glass-card p-3 flex items-center space-x-3 bg-white/5 border-none hover:bg-white/10"
                    >
                        <div className="flex-1 min-w-0">
                            <h5 className="font-bold text-sm truncate">{item.name}</h5>
                            <span className="text-primary-glow text-xs font-bold">${item.price}</span>
                        </div>
                        <div className="flex items-center bg-black/20 rounded-lg p-1">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-primary transition-colors"><Minus size={14} /></button>
                            <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-primary transition-colors"><Plus size={14} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="p-2 text-white/20 hover:text-secondary group transition-colors">
                            <Trash2 size={16} />
                        </button>
                    </motion.div>
                )) : (
                    <div className="flex flex-col items-center justify-center h-48 opacity-20">
                        <Calculator size={48} className="mb-4" />
                        <p>Order is empty</p>
                    </div>
                )}
            </AnimatePresence>
         </div>

         {/* Summary & Checkout */}
         <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
            <div className="flex justify-between text-sm text-white/50">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-2xl font-black">
                <span className="gradient-text">Total</span>
                <span className="text-primary-glow">${grandTotal.toFixed(2)}</span>
            </div>

            {/* HP Toggle */}
            <div className="flex items-center justify-between p-3 glass-card bg-primary/5 border-primary/20 cursor-pointer" onClick={() => setIsHP(!isHP)}>
                <div className="flex items-center space-x-2">
                    <CreditCard className={isHP ? "text-primary-glow" : "text-white/20"} />
                    <span className={`text-sm font-bold ${isHP ? "text-primary-glow" : "text-white/40"}`}>Hire Purchase Option</span>
                </div>
                <div className={`w-10 h-5 rounded-full relative transition-colors ${isHP ? "bg-primary" : "bg-white/10"}`}>
                    <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${isHP ? "left-6" : "left-1"}`} />
                </div>
            </div>

            {isHP ? (
                <div className="space-y-3 p-4 glass-card bg-white/5 border-white/10 text-xs animate-in slide-in-from-top-2">
                    <div className="flex justify-between">
                        <span className="text-white/40">Down Payment</span>
                        <input 
                            type="number" 
                            className="bg-transparent border-b border-white/10 text-right w-20 outline-none text-primary-glow" 
                            value={hpData.down_payment}
                            onChange={(e) => setHpData({...hpData, down_payment: e.target.value})}
                        />
                    </div>
                    <div className="flex justify-between">
                        <span className="text-white/40">Installments</span>
                        <select 
                            className="bg-transparent border-none outline-none"
                            value={hpData.total_installments}
                            onChange={(e) => setHpData({...hpData, total_installments: e.target.value})}
                        >
                            <option value="6" className="bg-surface">6 Months</option>
                            <option value="12" className="bg-surface">12 Months</option>
                            <option value="24" className="bg-surface">24 Months</option>
                        </select>
                    </div>
                    <div className="flex justify-between font-bold border-t border-white/5 pt-2 mt-2">
                        <span>Monthly Pay</span>
                        <span className="text-secondary-glow">${installmentAmount.toFixed(2)}</span>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setPaymentMethod('cash')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${paymentMethod === 'cash' ? 'bg-primary/20 ring-1 ring-primary' : 'bg-white/5 hover:bg-white/10'}`}
                    >
                        <Banknote size={20} className="mb-1" />
                        <span className="text-[10px] font-bold uppercase">Cash</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('card')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all ${paymentMethod === 'card' ? 'bg-primary/20 ring-1 ring-primary' : 'bg-white/5 hover:bg-white/10'}`}
                    >
                        <CreditCard size={20} className="mb-1" />
                        <span className="text-[10px] font-bold uppercase">Card</span>
                    </button>
                </div>
            )}

            <button 
                disabled={cart.length === 0 || sLoading}
                onClick={handleCheckout}
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center space-x-2 transition-all ${sLoading ? 'opacity-50' : 'bg-primary shadow-neon-primary hover:scale-[1.02] active:scale-95'}`}
            >
                {sLoading ? 'Processing...' : (
                    <>
                        <CheckCircle size={20} />
                        <span>Place Order</span>
                    </>
                )}
            </button>
         </div>

         {/* Success Overlay */}
         <AnimatePresence>
            {currentSale && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-background/90 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-10 text-center"
                >
                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6 animate-bounce">
                        <CheckCircle size={48} className="text-primary-glow" />
                    </div>
                    <h2 className="text-3xl font-black mb-2">Sale Successful!</h2>
                    <p className="text-white/40 mb-8 font-mono">Invoice: {currentSale.invoice_no}</p>
                    <div className="space-y-3 w-full">
                        <button onClick={() => window.print()} className="w-full btn-primary bg-primary flex items-center justify-center space-x-2 py-3">
                            <Printer size={18} />
                            <span>Print Receipt</span>
                        </button>
                        <button onClick={() => dispatch(resetCurrentSale())} className="w-full glass py-3 hover:bg-white/10 border-white/10 transition-colors">
                            Next Sale
                        </button>
                    </div>
                </motion.div>
            )}
         </AnimatePresence>
      </div>
    </div>
  );
}

export default Sales;
