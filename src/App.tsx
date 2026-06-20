import { useState, useEffect } from 'react';
import { Order, OrderStatus, RestaurantTable, CartItem } from './types';
import { INITIAL_TABLES, INITIAL_MENU_ITEMS } from './data';
import CherryBlossomCanvas from './components/CherryBlossomCanvas';
import LandingPage from './components/LandingPage';
import CustomerMenuView from './components/CustomerMenuView';
import KitchenDisplaySystem from './components/KitchenDisplaySystem';
import OwnerDashboard from './components/OwnerDashboard';
import AboutUsPage from './components/AboutUsPage';
import { 
  Sprout, 
  Smartphone, 
  UtensilsCrossed, 
  BarChart3, 
  BookOpen, 
  Heart, 
  Info, 
  Home,
  Check,
  Zap,
  DollarSign
} from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'landing' | 'demo' | 'about'>('landing');
  const [demoSubView, setDemoSubView] = useState<'menu' | 'kitchen' | 'owner'>('menu');
  const [orders, setOrders] = useState<Order[]>([]);
  const [tables, setTables] = useState<RestaurantTable[]>([]);
  const [showTesterGuide, setShowTesterGuide] = useState<boolean>(true);

  // Initialize with seed data on mount
  useEffect(() => {
    setTables(INITIAL_TABLES);
    
    // Seed initial active kitchen slips for live demonstration
    const seedOrders: Order[] = [
      {
        id: 'o_seed1',
        tableNumber: 4,
        items: [
          { menuItem: INITIAL_MENU_ITEMS[0], quantity: 2, selectedModifiers: ['Oat Milk', 'Standard 100%'], note: 'Extra hot broth' },
          { menuItem: INITIAL_MENU_ITEMS[5], quantity: 1, note: 'More wasabi please' }
        ],
        status: 'pending',
        createdAt: new Date(Date.now() - 175000).toISOString(), // 3 mins ago
        total: 31.00
      },
      {
        id: 'o_seed2',
        tableNumber: 2,
        items: [
          { menuItem: INITIAL_MENU_ITEMS[1], quantity: 1, selectedModifiers: ['Standard 100%'] },
          { menuItem: INITIAL_MENU_ITEMS[3], quantity: 1 }
        ],
        status: 'preparing',
        createdAt: new Date(Date.now() - 325000).toISOString(), // 5 mins ago
        total: 18.00
      },
      {
        id: 'o_seed3',
        tableNumber: 5,
        items: [
          { menuItem: INITIAL_MENU_ITEMS[8], quantity: 1 }
        ],
        status: 'ready',
        createdAt: new Date(Date.now() - 590000).toISOString(), // 9 mins ago
        total: 18.00
      }
    ];
    setOrders(seedOrders);
  }, []);

  const handlePlaceOrder = (cartItems: CartItem[], tableNum: number, note?: string) => {
    const subtotal = cartItems.reduce((acc, c) => acc + c.menuItem.price * c.quantity, 0);
    // Add tax and luxury cover fee
    const tax = subtotal * 0.10;
    const cover = subtotal * 0.05;
    const grandTotal = subtotal + tax + cover;

    const newOrder: Order = {
      id: `order_${Math.random().toString(36).substr(2, 9)}`,
      tableNumber: tableNum,
      items: cartItems,
      status: 'pending',
      createdAt: new Date().toISOString(),
      total: grandTotal,
      specialInstructions: note
    };

    setOrders(prev => [...prev, newOrder]);
    
    // Update table map status to indicate they are waiting for food
    setTables(prevTables => 
      prevTables.map(t => 
        t.id === tableNum 
          ? { ...t, status: 'waiting', currentOrderId: newOrder.id } 
          : t
      )
    );
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prevOrders => 
      prevOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o)
    );

    // Coordinate physical table state with order updates
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return;

    setTables(prevTables => 
      prevTables.map(t => {
        if (t.id === targetOrder.tableNumber) {
          if (newStatus === 'preparing') {
            return { ...t, status: 'dining' }; // Guests have been seated/notified
          }
          if (newStatus === 'completed') {
            return { ...t, status: 'needs-cleaning' }; // Just left table, needs wipe down
          }
          return t;
        }
        return t;
      })
    );
  };

  const handleUpdateTableStatus = (tableId: number, newStatus: 'empty' | 'ordering' | 'waiting' | 'dining' | 'needs-cleaning') => {
    setTables(prev => 
      prev.map(t => t.id === tableId ? { ...t, status: newStatus } : t)
    );
  };

  const triggerDirectDemoNavigation = (subView?: 'menu' | 'kitchen' | 'owner') => {
    setCurrentTab('demo');
    if (subView) {
      setDemoSubView(subView);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg paper-grain flex flex-col relative">
      
      {/* Decorative Morning Gradient canvas background */}
      <CherryBlossomCanvas />

      {/* Styled Top Header */}
      <header className="sticky top-0 w-full z-50 bg-brand-bg/85 backdrop-blur-md border-b border-brand-outline-variant/30 select-none">
        <div className="flex justify-between items-center max-w-[1280px] mx-auto px-6 md:px-16 h-20">
          
          {/* Logo */}
          <button 
            onClick={() => setCurrentTab('landing')}
            className="flex items-center gap-2 text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-brand-pink-glow border border-brand-outline-variant/40 flex items-center justify-center text-primary-brand group-hover:bg-[#ffe6f2] transition">
              <Sprout className="text-primary-brand text-2xl" size={20} />
            </div>
            <div>
              <span className="font-serif text-2xl font-black italic text-primary-brand block leading-none">RestOS</span>
              <span className="text-[10px] text-zinc-400 block tracking-widest font-sans font-bold leading-none uppercase mt-0.5">Hospitality Zen</span>
            </div>
          </button>

          {/* Navigation Links */}
          <nav className="hidden md:flex gap-8 items-center h-full">
            <button 
              onClick={() => setCurrentTab('landing')}
              className={`font-sans font-semibold text-xs uppercase tracking-widest cursor-pointer transition ${
                currentTab === 'landing' 
                  ? 'text-primary-brand border-b-2 border-primary-brand py-2' 
                  : 'text-on-brand-variant hover:text-primary-brand py-2'
              }`}
            >
              Overview
            </button>
            <button 
              onClick={() => setCurrentTab('about')}
              className={`font-sans font-semibold text-xs uppercase tracking-widest cursor-pointer transition ${
                currentTab === 'about' 
                  ? 'text-primary-brand border-b-2 border-primary-brand py-2' 
                  : 'text-on-brand-variant hover:text-primary-brand py-2'
              }`}
            >
              About Us
            </button>
            <button 
              onClick={() => {
                setCurrentTab('demo');
                setDemoSubView('menu');
              }}
              className={`font-sans font-semibold text-xs uppercase tracking-widest cursor-pointer transition ${
                currentTab === 'demo' && demoSubView === 'menu'
                  ? 'text-primary-brand border-b-2 border-primary-brand py-2' 
                  : 'text-on-brand-variant hover:text-primary-brand py-2'
              }`}
            >
              Guest Ordering
            </button>
            <button 
              onClick={() => {
                setCurrentTab('demo');
                setDemoSubView('kitchen');
              }}
              className={`font-sans font-semibold text-xs uppercase tracking-widest cursor-pointer transition ${
                currentTab === 'demo' && demoSubView === 'kitchen'
                  ? 'text-primary-brand border-b-2 border-primary-brand py-2' 
                  : 'text-on-brand-variant hover:text-primary-brand py-2'
              }`}
            >
              Kitchen slips (KDS)
            </button>
            <button 
              onClick={() => {
                setCurrentTab('demo');
                setDemoSubView('owner');
              }}
              className={`font-sans font-semibold text-xs uppercase tracking-widest cursor-pointer transition ${
                currentTab === 'demo' && demoSubView === 'owner'
                  ? 'text-primary-brand border-b-2 border-primary-brand py-2' 
                  : 'text-on-brand-variant hover:text-primary-brand py-2'
              }`}
            >
              Owner Desk
            </button>
          </nav>

          {/* Call-to-action */}
          <button 
            onClick={() => {
              setCurrentTab('demo');
              setDemoSubView('menu');
            }}
            className="bg-primary-brand hover:opacity-95 text-white font-serif font-black px-6 py-3 rounded-full text-xs tracking-wider bounce-effect cursor-pointer"
          >
            Start Operations Live
          </button>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 md:px-16 py-8 relative z-20">
        
        {currentTab === 'landing' ? (
          <LandingPage onNavigateToDemo={triggerDirectDemoNavigation} />
        ) : currentTab === 'about' ? (
          <AboutUsPage />
        ) : (
          <div className="space-y-6">
            
            {/* Live Synchronized Hub Controller */}
            <div className="bg-brand-surface border border-brand-outline-variant/35 rounded-3xl p-4 md:p-6 luxury-shadow relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4 select-none">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 bg-[#ffe6f2] border border-brand-outline-variant/30 py-1 px-3 rounded-full w-max">
                  <Zap size={11} className="text-primary-brand animate-pulse" />
                  <span className="text-[10px] text-primary-brand font-bold uppercase tracking-widest font-sans">Dynamic Demo Hub</span>
                </div>
                <h3 className="font-serif font-black text-xl text-on-brand-surface">RestOS Interactive Operations Flow</h3>
                <p className="text-xs text-on-brand-variant max-w-2xl leading-relaxed">
                  Toggle roles below in real-time. Slips pushed from the <strong>Customer Menu</strong> land instantly in the <strong>Kitchen Board</strong>, which triggers real cash yield updates inside the <strong>Owner Console</strong> when served completed!
                </p>
              </div>

              {/* Sub-Switch Buttons */}
              <div className="flex flex-wrap gap-2 shrink-0 font-sans">
                <button
                  onClick={() => setDemoSubView('menu')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold cursor-pointer transition-all-custom ${
                    demoSubView === 'menu' 
                      ? 'bg-primary-brand text-white shadow-md scale-102' 
                      : 'bg-[#f2ede9] hover:bg-neutral-100 text-on-brand-variant'
                  }`}
                >
                  <Smartphone size={14} />
                  <span>1. Customer Menu</span>
                </button>
                <button
                  onClick={() => setDemoSubView('kitchen')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold cursor-pointer transition-all-custom ${
                    demoSubView === 'kitchen' 
                      ? 'bg-primary-brand text-white shadow-md scale-102' 
                      : 'bg-[#f2ede9] hover:bg-neutral-100 text-on-brand-variant'
                  }`}
                >
                  <UtensilsCrossed size={14} />
                  <span>2. Kitchen slips (KDS)</span>
                </button>
                <button
                  onClick={() => setDemoSubView('owner')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold cursor-pointer transition-all-custom ${
                    demoSubView === 'owner' 
                      ? 'bg-primary-brand text-white shadow-md scale-102' 
                      : 'bg-[#f2ede9] hover:bg-neutral-100 text-on-brand-variant'
                  }`}
                >
                  <BarChart3 size={14} />
                  <span>3. Owner Analytics</span>
                </button>
              </div>
            </div>

            {/* Sub-view Rendering */}
            <div className="animate-fade-in relative">
              {demoSubView === 'menu' && (
                <div className="space-y-6">
                  {/* Small tester instructions */}
                  <div className="bg-brand-container-low border border-brand-outline-variant/30 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs leading-relaxed select-none">
                    <p className="text-on-brand-variant">
                      💡 <strong>Stall Simulator</strong>: You are viewing a premium guests table menu. Select standard modifiers (sweetness level, organic milk styles) and press <strong>Review Cart</strong> inside the smartphone, then submit the order to watch it synchronize with the cooking streams!
                    </p>
                    <button 
                      onClick={() => setDemoSubView('kitchen')}
                      className="text-[#ac2471] font-bold hover:underline whitespace-nowrap"
                    >
                      Check Kitchen Board →
                    </button>
                  </div>
                  
                  <CustomerMenuView 
                    onPlaceOrder={handlePlaceOrder} 
                    activeOrders={orders}
                  />
                </div>
              )}

              {demoSubView === 'kitchen' && (
                <div className="space-y-6">
                  {/* Small kitchen instructions */}
                  <div className="bg-brand-container-low border border-brand-outline-variant/30 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs leading-relaxed select-none">
                    <p className="text-on-brand-variant">
                      🧑‍🍳 <strong>Cooking coordinator</strong>: View and accept culinary requests. Press <strong>ಅಡುಗೆ ಪ್ರಾರಂಭಿಸಿ (Ignite Cook)</strong>, then <strong>ಸಿದ್ಧವಾಗಿದೆ (Plated)</strong>, and finally click <strong>ಬಡಿಸಲಾಗಿದೆ (Delivered)</strong> to mark the bill paid and trigger database financial updates.
                    </p>
                    <button 
                      onClick={() => setDemoSubView('owner')}
                      className="text-[#ac2471] font-bold hover:underline whitespace-nowrap"
                    >
                      Open Owner Analytics →
                    </button>
                  </div>

                  <KitchenDisplaySystem 
                    orders={orders} 
                    onUpdateStatus={handleUpdateOrderStatus} 
                  />
                </div>
              )}

              {demoSubView === 'owner' && (
                <div className="space-y-6">
                  {/* Small database instructions */}
                  <div className="bg-brand-container-low border border-brand-outline-variant/30 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs leading-relaxed select-none">
                    <p className="text-on-brand-variant">
                      📊 <strong>Manager Seat</strong>: Inspect real-time analytical cash yield graphs, popular dishes, active seating loads, and physical table states. Clear table cleaning tasks manually by clicking active Table Map stalls.
                    </p>
                    <button 
                      onClick={() => setDemoSubView('menu')}
                      className="text-[#ac2471] font-bold hover:underline whitespace-nowrap font-sans"
                    >
                      Go back to Guest Menu & Order more delicacies →
                    </button>
                  </div>

                  <OwnerDashboard 
                    orders={orders} 
                    tables={tables} 
                    onUpdateTableStatus={handleUpdateTableStatus}
                  />
                </div>
              )}
            </div>

          </div>
        )}
      </main>

      {/* Global Interactive Float Instruction Guide */}
      {showTesterGuide && (
        <div className="fixed bottom-4 left-4 z-50 max-w-xs md:max-w-sm bg-[#FAF7F2] border-2 border-primary-brand/35 p-4 rounded-2xl luxury-shadow flex gap-3 text-xs animate-slide-up leading-relaxed shadow-xl select-none">
          <div className="w-5 h-5 rounded-full bg-primary-brand/10 text-primary-brand font-bold flex items-center justify-center shrink-0">
            !
          </div>
          <div className="space-y-2">
            <div>
              <h4 className="font-serif font-black text-on-brand-surface leading-none">Kyoto Demo Instructions</h4>
              <p className="text-[10.5px] text-zinc-500 mt-1">This app is a fully active, end-to-end synchronized restaurant simulation:</p>
            </div>
            <ul className="list-decimal list-inside space-y-1 text-zinc-600 pl-0.5">
              <li>Place an order inside the <strong>Customer digital menu</strong> (Table 2 is selected).</li>
              <li>Go to the <strong>Kitchen slips board</strong> and transition the order to preparing and done.</li>
              <li>Check the <strong>Owner desk</strong> to see total yields and table occupancy updates!</li>
            </ul>
            <button 
              onClick={() => setShowTesterGuide(false)}
              className="text-primary-brand font-bold hover:underline block pt-1 cursor-pointer"
            >
              Understood, let me explore [Close]
            </button>
          </div>
        </div>
      )}

      {/* Styled Footer */}
      <footer className="bg-white/90 border-t border-brand-outline-variant/30 z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1 select-none">
            <span className="font-serif italic font-bold text-primary-brand">RestOS</span>
            <p className="text-zinc-400 text-xs font-sans">
              © 2026 RestOS Corporation. All rights reserved. Crafted for the hospitality of tomorrow.
            </p>
            <p className="text-zinc-400 text-xs font-sans mt-1">
              Contact: John Doe | johndoe@example.com
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <button onClick={() => setCurrentTab('landing')} className="text-xs text-zinc-500 hover:text-primary-brand transition underline cursor-pointer">Philosophy</button>
            <button onClick={() => { setCurrentTab('demo'); setDemoSubView('menu'); }} className="text-xs text-zinc-500 hover:text-primary-brand transition underline cursor-pointer">Menu Demo</button>
            <button onClick={() => { setCurrentTab('demo'); setDemoSubView('kitchen'); }} className="text-xs text-zinc-500 hover:text-primary-brand transition underline cursor-pointer">Kitchen slips</button>
            <button onClick={() => { setCurrentTab('demo'); setDemoSubView('owner'); }} className="text-xs text-zinc-500 hover:text-primary-brand transition underline cursor-pointer">Management Center</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
