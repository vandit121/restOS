import { useState } from 'react';
import { MenuItem, CartItem, Order } from '../types';
import { INITIAL_MENU_ITEMS } from '../data';
import { 
  Coffee, 
  Utensils, 
  Sparkles, 
  Cookie, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Check, 
  FileText, 
  Info,
  CheckCircle,
  Clock,
  ChevronLeft
} from 'lucide-react';

interface CustomerMenuViewProps {
  onPlaceOrder: (orderItems: CartItem[], tableNumber: number, note?: string) => void;
  activeOrders: Order[];
}

export default function CustomerMenuView({ onPlaceOrder, activeOrders }: CustomerMenuViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'beverages' | 'desserts' | 'mains' | 'specials'>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [tableNumber, setTableNumber] = useState<number>(2);
  const [specialNote, setSpecialNote] = useState<string>('');
  const [isCheckingOut, setIsCheckingOut] = useState<boolean>(false);
  const [orderComplete, setOrderComplete] = useState<boolean>(false);
  const [selectedItemForModal, setSelectedItemForModal] = useState<MenuItem | null>(null);
  
  // Custom modifiers for Kyoto Cafe
  const [selectedMilk, setSelectedMilk] = useState<string>('Whole Milk');
  const [selectedSweetness, setSelectedSweetness] = useState<string>('Standard 100%');
  const [modalQuantity, setModalQuantity] = useState<number>(1);
  const [modalNotes, setModalNotes] = useState<string>('');

  const filteredMenuItems = selectedCategory === 'all' 
    ? INITIAL_MENU_ITEMS 
    : INITIAL_MENU_ITEMS.filter(item => item.category === selectedCategory);

  const handleOpenItemModal = (item: MenuItem) => {
    setSelectedItemForModal(item);
    setModalQuantity(1);
    setSelectedMilk('Whole Milk');
    setSelectedSweetness('Standard 100%');
    setModalNotes('');
  };

  const handleAddToCartFromModal = () => {
    if (!selectedItemForModal) return;
    
    const modifiers = selectedItemForModal.category === 'beverages' 
      ? [selectedMilk, selectedSweetness] 
      : [];

    const newCartItem: CartItem = {
      menuItem: selectedItemForModal,
      quantity: modalQuantity,
      selectedModifiers: modifiers,
      note: modalNotes.trim() || undefined
    };

    setCart(prev => {
      // Check if item with same modifiers already exists
      const existingIndex = prev.findIndex(item => 
        item.menuItem.id === newCartItem.menuItem.id &&
        JSON.stringify(item.selectedModifiers) === JSON.stringify(newCartItem.selectedModifiers)
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += modalQuantity;
        return updated;
      }
      return [...prev, newCartItem];
    });

    setSelectedItemForModal(null);
  };

  const updateCartItemQuantity = (index: number, change: number) => {
    setCart(prev => {
      const updated = [...prev];
      const newQty = updated[index].quantity + change;
      if (newQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].quantity = newQty;
      }
      return updated;
    });
  };

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + item.menuItem.price * item.quantity, 0);
  };

  const TAX_RATE = 0.10; // 10% Japanese consumption tax
  const SERVICE_CHARGE = 0.05; // 5% quiet luxury table cover charge

  const handleSubmitOrder = () => {
    if (cart.length === 0) return;
    onPlaceOrder(cart, tableNumber, specialNote);
    setCart([]);
    setSpecialNote('');
    setIsCheckingOut(false);
    setOrderComplete(true);
    setTimeout(() => {
      setOrderComplete(false);
    }, 5000);
  };

  const tableOrders = activeOrders.filter(o => o.tableNumber === tableNumber);

  return (
    <div id="customer-phone" className="relative w-full max-w-[400px] mx-auto bg-brand-bg rounded-[40px] border-[10px] border-[#2C2A28] aspect-[9/19] flex flex-col shadow-2xl overflow-hidden my-4">
      {/* Phone StatusBar */}
      <div className="absolute top-0 left-0 w-full h-8 bg-[#2C2A28] text-white flex justify-between items-center px-6 text-xs z-50">
        <span>09:41</span>
        {/* Dynamic Notch */}
        <div className="w-24 h-4 bg-[#2C2A28] rounded-b-xl absolute top-0 left-1/2 transform -translate-x-1/2"></div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
          <span>WiFi</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 overflow-y-auto pt-10 pb-16 px-4 cursor-default select-none scrollbar-thin">
        
        {/* Underlay illustration watermark */}
        <div className="absolute top-12 right-2 opacity-5 pointer-events-none scale-75">
          <Coffee size={200} className="text-primary-brand" />
        </div>

        {orderComplete ? (
          <div className="h-full flex flex-col justify-center items-center text-center p-6 space-y-6 animate-fade-in pt-16">
            <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-md border border-emerald-100">
              <CheckCircle size={48} className="animate-bounce" />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-2xl text-on-brand-surface font-semibold">ಆದೇಶವನ್ನು ಸ್ವೀಕರಿಸಲಾಗಿದೆ</h3>
              <p className="font-serif text-lg text-primary-brand italic">Order Placed with Love</p>
            </div>
            <p className="text-sm text-on-brand-variant leading-relaxed max-w-xs bg-brand-surface p-4 rounded-2xl border border-brand-outline/10">
              Your gourmet selections have been sent to our master tea makers and kitchen artisans. Please relax and view your live status in the kitchen console.
            </p>
            <div className="bg-brand-container-low border border-brand-outline-variant/30 p-3 rounded-xl w-full flex items-center justify-between text-xs font-mono">
              <span className="text-on-brand-variant">Table Allocation:</span>
              <span className="font-semibold text-primary-brand">Table {tableNumber}</span>
            </div>
            <button 
              onClick={() => setOrderComplete(false)} 
              className="w-full bg-primary-brand hover:opacity-90 text-white font-medium py-3 rounded-full text-sm bounce-effect"
            >
              Order More Delicacies
            </button>
          </div>
        ) : isCheckingOut ? (
          <div className="pt-4 space-y-5 animate-fade-in">
            {/* Header */}
            <div className="flex items-center gap-2 pb-2">
              <button 
                onClick={() => setIsCheckingOut(false)} 
                className="p-1.5 hover:bg-brand-container-low rounded-full hover:text-primary-brand transition"
              >
                <ChevronLeft size={20} />
              </button>
              <div>
                <h3 className="font-serif text-xl font-bold tracking-tight">Your Order Preview</h3>
                <p className="text-xs text-on-brand-variant">Table {tableNumber} • Kyoto Boutique</p>
              </div>
            </div>

            {/* Cart Items */}
            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
              {cart.map((item, idx) => (
                <div key={idx} className="bg-brand-surface rounded-2xl border border-brand-outline/10 p-3.5 space-y-2 flex justify-between items-start gap-2">
                  <div className="space-y-1">
                    <span className="text-xs text-primary-brand uppercase tracking-wider font-semibold font-sans">
                      {item.menuItem.englishName}
                    </span>
                    <h4 className="font-serif font-bold text-on-brand-surface">{item.menuItem.name}</h4>
                    {item.selectedModifiers && item.selectedModifiers.length > 0 && (
                      <p className="text-[11px] text-on-brand-variant bg-brand-pink-glow/50 py-0.5 px-2 rounded-md inline-block">
                        {item.selectedModifiers.join(' • ')}
                      </p>
                    )}
                    {item.note && (
                      <p className="text-[11px] text-zinc-500 italic flex items-center gap-1">
                        <FileText size={10} /> "{item.note}"
                      </p>
                    )}
                    <p className="font-mono text-xs font-bold text-primary-brand pt-1">
                      ${(item.menuItem.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 bg-brand-container-low border border-brand-outline/10 rounded-full py-1 px-1.5 self-center">
                    <button 
                      onClick={() => updateCartItemQuantity(idx, 1)}
                      className="p-1 hover:text-primary-brand rounded-full hover:bg-brand-surface transition"
                    >
                      <Plus size={12} />
                    </button>
                    <span className="font-mono text-xs font-bold text-on-brand-surface px-1">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartItemQuantity(idx, -1)}
                      className="p-1 hover:text-primary-brand rounded-full hover:bg-brand-surface transition"
                    >
                      <Minus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Note & Customisations */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-on-brand-variant block pl-1">Chef Instructions / Notes</label>
              <textarea 
                value={specialNote}
                onChange={(e) => setSpecialNote(e.target.value)}
                placeholder="E.g. Extra hot ritual tea, allergies, or milk requests..."
                rows={2}
                className="w-full text-xs bg-brand-surface border border-brand-outline/20 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-primary-brand text-on-brand-surface"
              />
            </div>

            {/* Order Settings */}
            <div className="bg-brand-surface border border-brand-outline/10 rounded-[20px] p-4 space-y-2.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-on-brand-variant font-medium">Dining Table Stall</span>
                <select 
                  value={tableNumber} 
                  onChange={(e) => setTableNumber(Number(e.target.value))}
                  className="bg-brand-container-low text-primary-brand font-bold border-none rounded-lg p-1.5 text-xs focus:ring-1 focus:ring-primary-brand"
                >
                  <option value={1}>Table 1 (Zen Garden)</option>
                  <option value={2}>Table 2 (Sakura Window)</option>
                  <option value={3}>Table 3 (Tatami Alcove)</option>
                  <option value={4}>Table 4 (Engawa Porch)</option>
                  <option value={5}>Table 5 (Pine Canopy)</option>
                  <option value={6}>Table 6 (Bonsai Counter)</option>
                </select>
              </div>
            </div>

            {/* Receipt Summary */}
            <div className="bg-brand-container-low border border-brand-outline-variant/30 rounded-[20px] p-4 space-y-2 font-sans">
              <div className="flex justify-between text-xs text-on-brand-variant">
                <span>Authentic Cuisine</span>
                <span className="font-mono">${calculateSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-on-brand-variant">
                <span>Consumption Tax (10%)</span>
                <span className="font-mono">${(calculateSubtotal() * TAX_RATE).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-on-brand-variant">
                <span>Lux Cover Charge (5%)</span>
                <span className="font-mono">${(calculateSubtotal() * SERVICE_CHARGE).toFixed(2)}</span>
              </div>
              <div className="border-t border-brand-outline-variant/30 pt-2 flex justify-between text-sm font-bold text-on-brand-surface">
                <span className="font-serif">ಒಟ್ಟು (Grand Total)</span>
                <span className="font-mono text-primary-brand text-base">
                  ${(calculateSubtotal() * (1 + TAX_RATE + SERVICE_CHARGE)).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Confirm Send */}
            <button 
              onClick={handleSubmitOrder}
              disabled={cart.length === 0}
              className="w-full bg-primary-brand hover:opacity-95 text-white font-serif py-4 rounded-full font-bold text-sm tracking-wide bounce-effect shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <span>ಅಡುಗೆಮನೆಗೆ ಸಲ್ಲಿಸಿ • Submit to Kyoto Kitchen</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4 pt-2">
            {/* Logo and Greeting */}
            <div className="text-center py-2 relative">
              <div className="inline-flex items-center gap-1.5 bg-brand-container-high/40 border border-brand-outline-variant/30 px-3 py-1 rounded-full mb-1">
                <Sparkles size={11} className="text-primary-brand" />
                <span className="text-[10px] text-primary-brand tracking-widest font-sans uppercase font-bold">Kyoto Cafe Boutique</span>
              </div>
              <h2 className="font-serif font-bold text-2xl text-on-brand-surface tracking-tight leading-none mb-1">
                ಮೆನು
              </h2>
              <p className="font-serif text-sm text-primary-brand italic font-medium">Digital Tea House Menu</p>
            </div>

            {/* Active Table Quick Indicator */}
            <div className="bg-brand-surface p-3 rounded-2xl flex justify-between items-center border border-brand-outline/10 text-xs">
              <span className="text-on-brand-variant font-medium flex items-center gap-1.5">
                <Clock size={13} className="text-primary-brand animate-pulse" />
                Your Stall: Table {tableNumber}
              </span>
              <button 
                onClick={() => {
                  const nextTable = tableNumber >= 6 ? 1 : tableNumber + 1;
                  setTableNumber(nextTable);
                }}
                className="text-[11px] font-bold text-primary-brand hover:underline"
              >
                Change Table
              </button>
            </div>

            {/* Filter Pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none -mx-2 px-2">
              {[
                { id: 'all', icon: Coffee, title: 'All' },
                { id: 'beverages', icon: Coffee, title: 'Teas' },
                { id: 'desserts', icon: Cookie, title: 'Sweets' },
                { id: 'mains', icon: Utensils, title: 'Mains' },
                { id: 'specials', icon: Sparkles, title: 'Specials' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all-custom shrink-0 ${
                    selectedCategory === cat.id 
                      ? 'bg-primary-brand text-white shadow-sm scale-102' 
                      : 'bg-brand-surface hover:bg-brand-container border border-brand-outline/10 text-on-brand-variant'
                  }`}
                >
                  <cat.icon size={12} />
                  <span>{cat.title}</span>
                </button>
              ))}
            </div>

            {/* Active Table Orders Notification */}
            {tableOrders.length > 0 && (
              <div className="bg-brand-pink-glow/60 border border-brand-outline-variant/40 p-2.5 rounded-xl text-[11px] space-y-1 text-on-brand-variant">
                <div className="font-bold text-primary-brand flex justify-between">
                  <span>Current Active Order:</span>
                  <span className="uppercase">In Preparation</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span>{tableOrders.length} active request{tableOrders.length > 1 ? 's' : ''} in cook-stream</span>
                  <span className="italic font-bold">Stall {tableNumber}</span>
                </div>
              </div>
            )}

            {/* Menu Grid */}
            <div className="grid grid-cols-1 gap-3">
              {filteredMenuItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleOpenItemModal(item)}
                  className="w-full text-left bg-brand-surface hover:bg-brand-pink-glow/10 border border-brand-outline/10 rounded-2xl p-3 flex gap-3 text-sans relative overflow-hidden group hover:scale-[1.01] transition-all-custom duration-300 shadow-sm"
                >
                  {/* Popular Tag */}
                  {item.isPopular && (
                    <div className="absolute top-0 right-0 bg-[#ffd8ebd6] text-primary-brand border-l border-b border-brand-outline-variant/30 text-[9px] font-bold py-0.5 px-2.5 rounded-bl-xl tracking-wider">
                      ★ POPULAR
                    </div>
                  )}

                  <div className="w-[85px] h-[85px] rounded-xl overflow-hidden shrink-0 border border-brand-outline-variant/20 relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div className="space-y-0.5">
                      <span className="text-[10px] text-primary-brand font-semibold tracking-wider block uppercase">
                        {item.englishName}
                      </span>
                      <h3 className="font-serif font-bold text-sm text-on-brand-surface leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-[11px] text-on-brand-variant leading-snug line-clamp-2 pr-1">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex justify-between items-end pt-1">
                      <span className="font-mono text-sm font-bold text-primary-brand">${item.price.toFixed(2)}</span>
                      <span className="text-[10px] font-bold text-primary-brand bg-brand-pink-glow/30 border border-brand-outline-variant/30 py-0.5 px-2.5 rounded-full select-none hover:bg-primary-brand hover:text-white transition-colors">
                        + Add
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Item Customize Modal */}
      {selectedItemForModal && (
        <div className="absolute inset-0 bg-[#00000040] flex items-end justify-center z-50 animate-fade-in">
          <div className="bg-brand-surface w-full rounded-t-[32px] p-5 max-h-[82%] overflow-y-auto space-y-4 luxury-shadow border-t border-brand-outline-variant/50 animate-slide-up">
            
            {/* Header */}
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-xs text-primary-brand tracking-widest font-semibold block uppercase">
                  {selectedItemForModal.englishName}
                </span>
                <h3 className="font-serif font-bold text-xl text-on-brand-surface">
                  {selectedItemForModal.name}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedItemForModal(null)}
                className="bg-brand-container border border-brand-outline/10 text-on-brand-variant hover:text-primary-brand p-1.5 rounded-full transition"
              >
                <Minus size={14} />
              </button>
            </div>

            {/* Photo Card */}
            <div className="w-full h-36 rounded-2xl overflow-hidden border border-brand-outline-variant/20 relative">
              <img 
                src={selectedItemForModal.image} 
                alt={selectedItemForModal.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs font-mono text-sm font-bold text-primary-brand py-1 px-3 rounded-full border border-brand-outline-variant/30">
                ${selectedItemForModal.price.toFixed(2)}
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-on-brand-variant leading-relaxed bg-brand-container-low p-3.5 rounded-2xl border border-brand-outline/5">
              {selectedItemForModal.description}
            </p>

            {/* Custom Modifiers for Beverages */}
            {selectedItemForModal.category === 'beverages' && (
              <div className="space-y-3 pt-1 border-t border-brand-outline-variant/20">
                {/* Milk Selector */}
                <div className="space-y-1.5">
                  <h4 className="text-[11px] font-bold text-on-brand-variant uppercase tracking-wider">Choice of Craft Milk</h4>
                  <div className="flex gap-2">
                    {['Organic Milk', 'Hokkaido Milk', 'Oat Milk'].map(milk => (
                      <button
                        key={milk}
                        onClick={() => setSelectedMilk(milk)}
                        className={`flex-1 text-center py-2 px-1 text-[11px] rounded-xl font-medium border transition ${
                          selectedMilk === milk 
                            ? 'bg-[#ffe6f2] border-primary-brand text-primary-brand font-semibold' 
                            : 'bg-brand-container-low border-brand-outline/10 text-on-brand-variant'
                        }`}
                      >
                        {milk}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sweetness Selector */}
                <div className="space-y-1.5">
                  <h4 className="text-[11px] font-bold text-on-brand-variant uppercase tracking-wider">Organic Sweetness Grade</h4>
                  <div className="flex gap-2">
                    {['Unsweetened 0%', 'Less Sweet 50%', 'Standard 100%'].map(sweet => (
                      <button
                        key={sweet}
                        onClick={() => setSelectedSweetness(sweet)}
                        className={`flex-1 text-center py-2 px-1 text-[11px] rounded-xl font-medium border transition ${
                          selectedSweetness === sweet 
                            ? 'bg-[#ffe6f2] border-primary-brand text-primary-brand font-semibold' 
                            : 'bg-brand-container-low border-brand-outline/10 text-on-brand-variant'
                        }`}
                      >
                        {sweet}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="flex justify-between items-center bg-brand-container-low border border-brand-outline/15 rounded-2xl p-3">
              <span className="text-xs font-semibold text-on-brand-variant">Quantity</span>
              <div className="flex items-center gap-4 bg-brand-surface border border-brand-outline/10 rounded-full px-2 py-1">
                <button 
                  onClick={() => setModalQuantity(prev => Math.max(1, prev - 1))}
                  className="p-1 hover:text-primary-brand rounded-full text-zinc-400"
                >
                  <Minus size={14} />
                </button>
                <span className="font-mono text-sm font-bold text-on-brand-surface w-4 text-center">{modalQuantity}</span>
                <button 
                  onClick={() => setModalQuantity(prev => prev + 1)}
                  className="p-1 hover:text-primary-brand rounded-full text-zinc-400"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Special notes for kitchen */}
            <div className="space-y-1.5">
              <h4 className="text-[11px] font-bold text-on-brand-variant uppercase tracking-wider pl-1">Kitchen Preparation Note</h4>
              <input
                type="text"
                value={modalNotes}
                onChange={(e) => setModalNotes(e.target.value)}
                placeholder="E.g. No glaze, make extra hot, cocoa topping..."
                className="w-full text-xs bg-brand-container-low border border-brand-outline/15 rounded-xl py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-primary-brand text-on-brand-surface"
              />
            </div>

            {/* Confirm Add */}
            <button 
              onClick={handleAddToCartFromModal}
              className="w-full bg-primary-brand hover:opacity-95 text-white font-serif py-3.5 rounded-full font-semibold text-sm tracking-wide bounce-effect shadow-md block text-center"
            >
              Add with customisations • ${(selectedItemForModal.price * modalQuantity).toFixed(2)}
            </button>
          </div>
        </div>
      )}

      {/* Floating Checkout Bar (Sticky at bottom inside mobile viewport) */}
      {cart.length > 0 && !isCheckingOut && (
        <div className="absolute bottom-0 left-0 w-full bg-brand-surface border-t border-brand-outline/10 p-3 flex justify-between items-center z-40 animate-slide-up">
          <div className="flex items-center gap-2">
            <div className="relative bg-primary-brand text-white p-2.5 rounded-xl">
              <ShoppingCart size={16} />
              <div className="absolute -top-1.5 -right-1.5 bg-brand-pink-glow border border-primary-brand text-primary-brand font-bold rounded-full w-5 h-5 text-[10px] flex items-center justify-center font-mono">
                {cart.reduce((s, c) => s + c.quantity, 0)}
              </div>
            </div>
            <div>
              <p className="text-[10px] text-on-brand-variant uppercase tracking-wider leading-none">Subtotal Balance</p>
              <h4 className="font-mono text-sm font-extrabold text-primary-brand">${calculateSubtotal().toFixed(2)}</h4>
            </div>
          </div>
          <button 
            onClick={() => setIsCheckingOut(true)}
            className="bg-primary-brand hover:opacity-95 text-white font-serif font-bold text-xs tracking-wider py-2.5 px-5 rounded-full bounce-effect shadow-md"
          >
            Review Cart (ಬಿಲ್) →
          </button>
        </div>
      )}
    </div>
  );
}
