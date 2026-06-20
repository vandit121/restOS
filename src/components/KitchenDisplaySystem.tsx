import { useEffect, useState } from 'react';
import { Order, OrderStatus } from '../types';
import { 
  Flame, 
  UtensilsCrossed, 
  Check, 
  AlertCircle, 
  Bell, 
  Clock, 
  User, 
  Compass, 
  Play, 
  Award,
  Archive,
  CheckCircle
} from 'lucide-react';

interface KitchenDisplaySystemProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, newStatus: OrderStatus) => void;
}

export default function KitchenDisplaySystem({ orders, onUpdateStatus }: KitchenDisplaySystemProps) {
  // We want to calculate running elapsed time
  const [now, setNow] = useState<number>(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const playChime = (frequency: number, type: OscillatorType = 'sine') => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.2);
    } catch (e) {
      // Ignored if browser blocks audio
    }
  };

  const notifyPrepare = (orderId: string) => {
    playChime(587.33, 'triangle'); // D5 note
    onUpdateStatus(orderId, 'preparing');
  };

  const notifyReady = (orderId: string) => {
    playChime(659.25, 'sine'); // E5 note
    onUpdateStatus(orderId, 'ready');
  };

  const notifyComplete = (orderId: string) => {
    playChime(880.00, 'sine'); // A5 double chime of success
    setTimeout(() => playChime(1046.50, 'sine'), 150); // C6 note
    onUpdateStatus(orderId, 'completed');
  };

  const filterByStatus = (statuses: OrderStatus[]) => {
    return orders.filter(order => statuses.includes(order.status));
  };

  const getElapsedTime = (createdAt: string) => {
    const createdTime = new Date(createdAt).getTime();
    const diff = Math.max(0, now - createdTime);
    const m = Math.floor(diff / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const getTimerColor = (createdAt: string) => {
    const createdTime = new Date(createdAt).getTime();
    const diff = now - createdTime;
    if (diff > 480000) return 'text-red-600 bg-red-50 border-red-200 animate-pulse'; // 8 mins - Delay!
    if (diff > 240000) return 'text-amber-600 bg-amber-50 border-amber-200'; // 4 mins - Slow
    return 'text-primary-brand bg-brand-pink-glow/30 border-brand-outline-variant/30';
  };

  const pendingOrders = filterByStatus(['pending']);
  const preparingOrders = filterByStatus(['preparing']);
  const readyOrders = filterByStatus(['ready']);
  const archivableOrders = filterByStatus(['completed']);

  return (
    <div className="space-y-6 pt-2">
      {/* KDS Header Banner */}
      <div className="bg-[#2C2A28] text-white p-5 rounded-[24px] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border border-[#fffdf91a] shadow-md relative overflow-hidden">
        {/* Subtle glowing light */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-brand/20 blur-3xl rounded-full"></div>
        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block"></span>
            <span className="text-[10px] uppercase tracking-wider font-semibold font-mono text-zinc-300">Live Operation Stream</span>
          </div>
          <h2 className="font-serif text-2xl font-bold tracking-tight">ಕೇಂದ್ರ KDS ನಿಲ್ದಾಣ • Central KDS Station</h2>
          <p className="text-xs text-zinc-400">Direct coordinate flow from Guest QR requests to the Culinary Prep Line.</p>
        </div>
        <div className="flex items-center gap-3 z-10 font-mono text-xs text-zinc-300 shrink-0 bg-white/10 px-4 py-2.5 rounded-xl border border-white/10">
          <Clock size={14} className="text-primary-container" />
          <span>Kyoto Time: {new Date().toLocaleTimeString()}</span>
          <span className="text-zinc-500 font-bold">|</span>
          <span className="text-emerald-400 font-bold font-mono">ONLINE</span>
        </div>
      </div>

      {/* Grid Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
        
        {/* Column 1: Received / Pending Queue */}
        <div className="bg-[#FAF7F2] p-5 rounded-[24px] border border-brand-outline-variant/50 space-y-4 shadow-sm">
          <div className="flex justify-between items-center border-b border-brand-outline-variant/30 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-[#2C2A28]">
                <Bell size={15} />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#2C2A28]">ಹೊಸ ಆದೇಶಗಳು (New Stream)</h3>
                <p className="text-[10px] text-zinc-500">Awaiting kitchen ignition</p>
              </div>
            </div>
            <span className="font-mono text-xs font-bold bg-[#2C2A28] text-white py-0.5 px-2.5 rounded-full">
              {pendingOrders.length}
            </span>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[580px] pr-1.5 scrollbar-thin">
            {pendingOrders.length === 0 ? (
              <div className="text-center py-12 text-zinc-400 font-serif italic text-xs space-y-2">
                <UtensilsCrossed className="mx-auto text-zinc-300 opacity-60" size={30} />
                <p>No new order slips active</p>
              </div>
            ) : (
              pendingOrders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-4 border border-brand-outline-variant/40 luxury-shadow space-y-3.5 relative overflow-hidden transition hover:border-primary-brand/35">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif font-black text-lg text-[#2C2A28]">Table Stall {order.tableNumber}</h4>
                      <p className="text-[9px] text-zinc-400 font-mono">Slip: #{order.id.slice(-5).toUpperCase()}</p>
                    </div>
                    <div className={`flex items-center gap-1 font-mono text-xs font-bold border rounded-lg py-1 px-2.5 ${getTimerColor(order.createdAt)}`}>
                      <Clock size={11} />
                      <span>{getElapsedTime(order.createdAt)}</span>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-brand-outline-variant/40 pt-2.5 space-y-2">
                    {order.items.map((item, id) => (
                      <div key={id} className="flex justify-between items-start text-xs text-[#2C2A28]">
                        <div className="space-y-0.5">
                          <p className="font-serif font-bold">
                            <span className="text-primary-brand font-mono font-black pr-1">{item.quantity}x</span> {item.menuItem.name}
                          </p>
                          <p className="text-[10px] text-zinc-500 leading-none">{item.menuItem.englishName}</p>
                          {item.selectedModifiers && item.selectedModifiers.length > 0 && (
                            <p className="text-[9px] text-[#ac2471] italic">
                              » {item.selectedModifiers.join(', ')}
                            </p>
                          )}
                          {item.note && (
                            <p className="text-[9px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-md inline-block font-sans mt-0.5 border border-amber-100">
                              Note: "{item.note}"
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {order.specialInstructions && (
                    <div className="bg-neutral-50 p-2 rounded-xl text-[10px] text-zinc-600 border border-neutral-100">
                      <strong className="font-sans block text-zinc-800">Special Instructions:</strong>
                      "{order.specialInstructions}"
                    </div>
                  )}

                  <button 
                    onClick={() => notifyPrepare(order.id)}
                    className="w-full bg-[#primary-brand] bg-primary-brand hover:opacity-90 text-white font-serif font-semibold text-xs tracking-wider py-2.5 rounded-xl shadow-xs transition flex justify-center items-center gap-1.5 cursor-pointer"
                  >
                    <Flame size={13} className="animate-pulse" />
                    <span>ಅಡುಗೆ ಪ್ರಾರಂಭಿಸಿ (Ignite Cook)</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Column 2: Preparing Queue */}
        <div className="bg-[#FAF7F2] p-5 rounded-[24px] border border-brand-outline-variant/50 space-y-4 shadow-sm">
          <div className="flex justify-between items-center border-b border-brand-outline-variant/30 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100">
                <Flame size={15} className="animate-spin" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#2C2A28]">ಅಡುಗೆಯಲ್ಲಿದೆ (Cooking Prep)</h3>
                <p className="text-[10px] text-zinc-500">Active chef lines</p>
              </div>
            </div>
            <span className="font-mono text-xs font-bold bg-orange-600 text-white py-0.5 px-2.5 rounded-full">
              {preparingOrders.length}
            </span>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[580px] pr-1.5 scrollbar-thin">
            {preparingOrders.length === 0 ? (
              <div className="text-center py-12 text-zinc-400 font-serif italic text-xs space-y-2">
                <Flame className="mx-auto text-zinc-200" size={30} />
                <p>No active preparations</p>
              </div>
            ) : (
              preparingOrders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-4 border border-orange-200/50 shadow-md space-y-3.5 relative overflow-hidden transition">
                  <div className="absolute top-0 left-0 h-1 bg-amber-500 animate-pulse w-full"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif font-black text-lg text-[#2C2A28]">Table Stall {order.tableNumber}</h4>
                      <p className="text-[9px] text-zinc-400 font-mono">Slip: #{order.id.slice(-5).toUpperCase()}</p>
                    </div>
                    <div className={`flex items-center gap-1 font-mono text-xs font-bold border rounded-lg py-1 px-2.5 ${getTimerColor(order.createdAt)}`}>
                      <Clock size={11} className="animate-spin text-orange-500" />
                      <span>{getElapsedTime(order.createdAt)}</span>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-brand-outline-variant/40 pt-2.5 space-y-2">
                    {order.items.map((item, id) => (
                      <div key={id} className="flex justify-between items-start text-xs text-[#2C2A28]">
                        <div className="space-y-0.5">
                          <p className="font-serif font-bold">
                            <span className="text-amber-600 font-bold pr-1">{item.quantity}x</span> {item.menuItem.name}
                          </p>
                          <p className="text-[10px] text-zinc-500">{item.menuItem.englishName}</p>
                          {item.selectedModifiers && item.selectedModifiers.length > 0 && (
                            <p className="text-[9px] text-[#ac2471] italic">
                              » {item.selectedModifiers.join(', ')}
                            </p>
                          )}
                          {item.note && (
                            <p className="text-[9px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-md inline-block mt-0.5 border border-amber-100">
                              Note: "{item.note}"
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {order.specialInstructions && (
                    <div className="bg-neutral-50 p-2 rounded-xl text-[10px] text-zinc-600 border border-neutral-100">
                      "{order.specialInstructions}"
                    </div>
                  )}

                  <button 
                    onClick={() => notifyReady(order.id)}
                    className="w-full bg-[#f2ede9] hover:bg-[#ffb6c1]/20 border border-[#ac2471]/30 text-primary-brand font-serif font-semibold text-xs tracking-wider py-2.5 rounded-xl transition flex justify-center items-center gap-1.5 cursor-pointer"
                  >
                    <Check size={13} />
                    <span>ಸಿದ್ಧವಾಗಿದೆ (Ready/Plated)</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Column 3: Ready to Serve Queue */}
        <div className="bg-[#FAF7F2] p-5 rounded-[24px] border border-brand-outline-variant/50 space-y-4 shadow-sm">
          <div className="flex justify-between items-center border-b border-brand-outline-variant/30 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100 animate-pulse">
                <Compass size={15} />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#2C2A28]">ಬಡಿಸಲು ಸಿದ್ಧ (Ready to Serve)</h3>
                <p className="text-[10px] text-zinc-500">Waitstaff calling</p>
              </div>
            </div>
            <span className="font-mono text-xs font-bold bg-emerald-600 text-white py-0.5 px-2.5 rounded-full">
              {readyOrders.length}
            </span>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[580px] pr-1.5 scrollbar-thin">
            {readyOrders.length === 0 ? (
              <div className="text-center py-12 text-zinc-400 font-serif italic text-xs space-y-2">
                <Compass className="mx-auto text-zinc-200" size={30} />
                <p>No meals waiting for service</p>
              </div>
            ) : (
              readyOrders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-4 border-l-4 border-l-emerald-500 border border-zinc-200/60 shadow-md space-y-3.5 relative overflow-hidden transition">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif font-black text-lg text-[#2C2A28]">Table Stall {order.tableNumber}</h4>
                      <p className="text-[9px] text-zinc-400 font-mono">Slip: #{order.id.slice(-5).toUpperCase()}</p>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center gap-1 font-mono text-xs font-bold rounded-lg py-1 px-2.5">
                      <Award size={11} />
                      <span>Ready</span>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-brand-outline-variant/40 pt-2.5 space-y-1.5 text-xs text-[#2C2A28]">
                    {order.items.map((item, id) => (
                      <div key={id} className="flex justify-between font-bold">
                        <span>{item.quantity}x {item.menuItem.name}</span>
                        <span className="text-[10px] text-zinc-500 font-normal">Table {order.tableNumber}</span>
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={() => notifyComplete(order.id)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-serif font-semibold text-xs py-2.5 rounded-xl shadow-xs transition flex justify-center items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle size={13} />
                    <span>ಬಡಿಸಲಾಗಿದೆ (Delivered & Paid)</span>
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Column 4: History / Archive (Tablet/Desktop Only view) */}
        <div className="hidden xl:block bg-[#FAF7F2] p-5 rounded-[24px] border border-brand-outline-variant/50 space-y-4 shadow-sm">
          <div className="flex justify-between items-center border-b border-brand-outline-variant/30 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#ede7e4] flex items-center justify-center text-zinc-600">
                <Archive size={14} />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-[#2C2A28]">ನೀಡಲಾಗಿದೆ (Delivered Slip Logs)</h3>
                <p className="text-[10px] text-zinc-500">Completed cycles today</p>
              </div>
            </div>
            <span className="font-mono text-xs font-bold bg-[#ede7e4] text-[#2C2A28] py-0.5 px-2.5 rounded-full">
              {archivableOrders.length}
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[580px] pr-1.5 scrollbar-thin">
            {archivableOrders.length === 0 ? (
              <div className="text-center py-12 text-zinc-400 font-serif italic text-xs">
                <p>No settled orders yet</p>
              </div>
            ) : (
              archivableOrders.slice().reverse().map(order => (
                <div key={order.id} className="bg-white/80 rounded-xl p-3 border border-brand-outline/10 text-xs text-[#2C2A28] space-y-1">
                  <div className="flex justify-between font-serif font-bold text-[13px]">
                    <span>Table {order.tableNumber}</span>
                    <span className="font-mono text-zinc-500 text-xs">${order.total.toFixed(2)}</span>
                  </div>
                  <div className="text-[10px] text-zinc-500 truncate flex justify-between">
                    <span>{order.items.map(i => `${i.quantity}x ${i.menuItem.name}`).join(', ')}</span>
                    <span className="font-mono text-[9px]">{new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
