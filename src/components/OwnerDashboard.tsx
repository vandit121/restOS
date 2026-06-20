import { useState } from 'react';
import { Order, RestaurantTable, MenuItem } from '../types';
import { INITIAL_MENU_ITEMS } from '../data';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  DollarSign, 
  TrendingUp, 
  ShoppingBag, 
  Percent, 
  Users, 
  Coffee, 
  Check, 
  AlertCircle,
  Clock,
  Sparkles,
  MapPin,
  RefreshCw
} from 'lucide-react';

interface OwnerDashboardProps {
  orders: Order[];
  tables: RestaurantTable[];
  onUpdateTableStatus: (tableId: number, status: 'empty' | 'ordering' | 'waiting' | 'dining' | 'needs-cleaning') => void;
}

export default function OwnerDashboard({ orders, tables, onUpdateTableStatus }: OwnerDashboardProps) {
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);

  // Complete orders calculate real revenue
  const completedOrders = orders.filter(o => o.status === 'completed');
  const totalRevenue = completedOrders.reduce((sum, o) => sum + o.total, 0) + 1280.50; // Starter offset base for high-fidelity demo
  const orderCount = completedOrders.length + 42; // Starter offset base for high-fidelity demo
  const averageValue = orderCount > 0 ? totalRevenue / orderCount : 0;
  
  // Table occupancy
  const occupiedTables = tables.filter(t => t.status !== 'empty').length;
  const occupancyRate = Math.round((occupiedTables / tables.length) * 100);

  // Real-time calculation of ordered items
  const getItemCounts = () => {
    const counts: { [key: string]: number } = {};
    orders.forEach(o => {
      o.items.forEach(c => {
        counts[c.menuItem.id] = (counts[c.menuItem.id] || 0) + c.quantity;
      });
    });
    // Add some default counts so list looks fully populated initially
    INITIAL_MENU_ITEMS.forEach((it, idx) => {
      counts[it.id] = (counts[it.id] || 0) + (9 - idx);
    });

    return Object.entries(counts)
      .map(([id, count]) => {
        const item = INITIAL_MENU_ITEMS.find(m => m.id === id);
        return { item, count };
      })
      .filter(entry => entry.item !== undefined)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  };

  const topItems = getItemCounts();

  // Simulated chart data
  const revenueChartData = [
    { name: '08am', revenue: 140 },
    { name: '10am', revenue: 320 },
    { name: '12pm', revenue: 840 },
    { name: '02pm', revenue: 510 },
    { name: '04pm', revenue: 380 },
    { name: '06pm', revenue: 990 },
    { name: '08pm', revenue: totalRevenue > 1280 ? totalRevenue - 600 : 1100 },
    { name: '10pm', revenue: 320 }
  ];

  const monthChartData = [
    { name: 'Jan', revenue: 12400 },
    { name: 'Feb', revenue: 14800 },
    { name: 'Mar', revenue: 21200 },
    { name: 'Apr', revenue: 29500 },
    { name: 'May', revenue: 25400 },
    { name: 'Jun', revenue: 28900 + (totalRevenue - 1280.50) } // sync live orders with the chart!
  ];

  const getTableStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'empty':
        return 'bg-zinc-100 text-zinc-600 border-zinc-200';
      case 'ordering':
        return 'bg-blue-50 text-blue-600 border-blue-200 animate-pulse';
      case 'waiting':
        return 'bg-amber-50 text-amber-600 border-amber-200';
      case 'dining':
        return 'bg-pink-50 text-primary-brand border-brand-outline-variant/30';
      case 'needs-cleaning':
        return 'bg-red-50 text-red-600 border-red-200';
      default:
        return 'bg-zinc-100 text-zinc-600 border-zinc-200';
    }
  };

  const selectedTable = tables.find(t => t.id === selectedTableId);
  const selectedTableOrders = selectedTableId 
    ? orders.filter(o => o.tableNumber === selectedTableId && o.status !== 'completed' && o.status !== 'cancelled')
    : [];

  return (
    <div className="space-y-6 pt-2">
      {/* Overview Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter font-sans">
        
        {/* KPI 1: Revenue */}
        <div className="bg-[#FFFDF9] rounded-2xl p-5 border border-brand-outline-variant/30 luxury-shadow flex justify-between items-center relative overflow-hidden group">
          <div className="space-y-1 z-10">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold block">Today's Total Yield</span>
            <h3 className="font-mono text-2xl font-black text-on-brand-surface">${totalRevenue.toFixed(2)}</h3>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
              <TrendingUp size={12} />
              +14.5% vs yesterday
            </span>
          </div>
          <div className="w-12 h-12 rounded-full bg-brand-pink-glow/40 flex items-center justify-center text-primary-brand z-10 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <DollarSign size={22} />
          </div>
        </div>

        {/* KPI 2: Order Slips */}
        <div className="bg-[#FFFDF9] rounded-2xl p-5 border border-brand-outline-variant/30 luxury-shadow flex justify-between items-center relative overflow-hidden group">
          <div className="space-y-1 z-10">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold block">Processed Tickets</span>
            <h3 className="font-mono text-2xl font-black text-on-brand-surface">{orderCount} Slips</h3>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
              <TrendingUp size={12} />
              +8.2% vs last hour
            </span>
          </div>
          <div className="w-12 h-12 rounded-full bg-pink-100/40 flex items-center justify-center text-secondary-brand z-10 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <ShoppingBag size={22} />
          </div>
        </div>

        {/* KPI 3: Average Check */}
        <div className="bg-[#FFFDF9] rounded-2xl p-5 border border-brand-outline-variant/30 luxury-shadow flex justify-between items-center relative overflow-hidden group">
          <div className="space-y-1 z-10">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold block">Average Guest Ticket</span>
            <h3 className="font-mono text-2xl font-black text-on-brand-surface">${averageValue.toFixed(2)}</h3>
            <span className="text-[10px] text-primary-brand font-bold flex items-center gap-0.5">
              <Sparkles size={11} className="animate-spin" />
              Ceremonial standard
            </span>
          </div>
          <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-700 z-10 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <Coffee size={22} />
          </div>
        </div>

        {/* KPI 4: Occupancy */}
        <div className="bg-[#FFFDF9] rounded-2xl p-5 border border-brand-outline-variant/30 luxury-shadow flex justify-between items-center relative overflow-hidden group">
          <div className="space-y-1 z-10">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold block">Active Atrium Load</span>
            <h3 className="font-mono text-2xl font-black text-on-brand-surface">{occupancyRate}%</h3>
            <span className="text-[10px] text-[#ac2471] font-bold">
              {tables.filter(t => t.status !== 'empty').length} of {tables.length} tables active
            </span>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 z-10 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <Percent size={22} />
          </div>
        </div>

      </div>

      {/* Main Grid: Interactive Map & Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        
        {/* Visual Table Map (Occupies 2 Cols on Big Screens) */}
        <div className="lg:col-span-2 bg-[#FFFDF9] p-6 rounded-[24px] border border-brand-outline-variant/30 luxury-shadow space-y-4">
          <div className="flex justify-between items-center border-b border-brand-outline-variant/20 pb-3">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#2C2A28]">ಸಕ್ರಿಯ ಮಹಡಿ ನಕ್ಷೆ • Active Floor Map</h3>
              <p className="text-xs text-on-brand-variant">Tap a table slot to manage guest checkout, dining status, or bill reset.</p>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 bg-zinc-50 px-3 py-1.5 rounded-lg">
              <MapPin size={11} className="text-primary-brand" />
              <span>Kyoto Atrium Main</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-2">
            {tables.map(table => {
              const activeTableOrders = orders.filter(o => o.tableNumber === table.id && o.status !== 'completed' && o.status !== 'cancelled');
              const currentBill = activeTableOrders.reduce((sum, o) => sum + o.total, 0);

              return (
                <button
                  key={table.id}
                  onClick={() => setSelectedTableId(table.id === selectedTableId ? null : table.id)}
                  className={`relative p-5 rounded-[20px] text-left border cursor-pointer select-none transition-all-custom ${
                    selectedTableId === table.id
                      ? 'border-primary-brand ring-1 ring-primary-brand bg-brand-pink-glow/10 translate-y-[-2px]'
                      : 'border-brand-outline-variant/20 bg-[#FFFDF9] hover:bg-neutral-50 hover:translate-y-[-1px]'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="font-serif font-black text-base text-[#2C2A28]">
                        Stall {table.id}
                      </span>
                      <span className={`text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${getTableStatusBadgeClass(table.status)}`}>
                        {table.status}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[10px] text-zinc-400 leading-none truncate">{table.name}</p>
                      <span className="text-[10px] text-on-brand-variant font-medium flex items-center gap-1">
                        <Users size={11} className="text-zinc-400" />
                        Cap: {table.capacity} guests
                      </span>
                    </div>

                    <div className="border-t border-brand-outline-variant/20 pt-2 flex justify-between items-center">
                      <span className="text-[10px] text-zinc-400">Active bill:</span>
                      <span className="font-mono text-xs font-bold text-primary-brand">
                        ${currentBill.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Table Detail Panel if selected */}
          {selectedTableId && selectedTable && (
            <div className="bg-brand-container-low border border-brand-outline-variant/40 rounded-2xl p-4 space-y-3 animate-fade-in font-sans">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-serif font-bold text-sm text-on-brand-surface">
                    Selected: {selectedTable.name} (Stall {selectedTableId})
                  </h4>
                  <p className="text-xs text-on-brand-variant">Operational Management Panel</p>
                </div>
                <button 
                  onClick={() => setSelectedTableId(null)}
                  className="text-xs text-zinc-400 hover:text-zinc-600 font-bold"
                >
                  Close Panel [X]
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                {/* Detail */}
                <div className="bg-white p-3 rounded-xl border border-brand-outline-variant/10 space-y-2 text-xs">
                  <p className="font-bold border-b border-zinc-100 pb-1">Occupancy Details & Orders</p>
                  {selectedTableOrders.length === 0 ? (
                    <p className="text-zinc-400 italic text-[11px] py-1">No active cooking tickets for this Table.</p>
                  ) : (
                    selectedTableOrders.map(o => (
                      <div key={o.id} className="space-y-1 pb-1.5 border-b border-dashed border-zinc-100 last:border-none">
                        <div className="flex justify-between font-bold text-primary-brand">
                          <span>Slip #{o.id.slice(-5).toUpperCase()}</span>
                          <span className="uppercase text-[9px]">{o.status}</span>
                        </div>
                        <ul className="text-[11px] list-disc list-inside text-zinc-600 pl-1">
                          {o.items.map((it, idx) => (
                            <li key={idx} className="truncate">
                              {it.quantity}x {it.menuItem.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  )}
                </div>

                {/* Quick actions */}
                <div className="bg-white p-3 rounded-xl border border-brand-outline-variant/10 space-y-2 text-xs flex flex-col justify-between">
                  <div>
                    <p className="font-bold border-b border-zinc-100 pb-1">Administrative State Toggles</p>
                    <p className="text-[10px] text-zinc-400 pt-1">Manually force this table to a new hospitality status.</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {[
                      { st: 'empty', label: 'Clear to Empty' },
                      { st: 'dining', label: 'Set to Dining' },
                      { st: 'needs-cleaning', label: 'Needs Dusting' }
                    ].map(act => (
                      <button
                        key={act.st}
                        onClick={() => onUpdateTableStatus(selectedTable.id, act.st as any)}
                        className={`text-[10px] font-medium py-1 px-2 rounded-md border cursor-pointer transition ${
                          selectedTable.status === act.st
                            ? 'bg-primary-brand/10 text-primary-brand border-primary-brand/30'
                            : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                        }`}
                      >
                        {act.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Real-time Popular Dishes list */}
        <div className="bg-[#FFFDF9] p-6 rounded-[24px] border border-brand-outline-variant/30 luxury-shadow space-y-5">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#2C2A28]">ಜನಪ್ರಿಯ ಮೆನು • Popular Delicacies</h3>
            <p className="text-xs text-on-brand-variant">Real-time ranking based on overall order frequency.</p>
          </div>

          <div className="space-y-3.5">
            {topItems.map((entry, idx) => (
              <div key={entry.item!.id} className="flex justify-between items-center text-sans bg-brand-container-low/40 p-3 rounded-xl border border-brand-outline-variant/10 group hover:bg-neutral-50 transition">
                <div className="flex items-center gap-3">
                  {/* Circular ranking */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold font-mono border ${
                    idx === 0 
                      ? 'bg-[#ffe6f2] border-primary-brand text-primary-brand' 
                      : 'bg-neutral-100 border-neutral-300 text-neutral-600'
                  }`}>
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-xs text-on-brand-surface leading-tight group-hover:text-primary-brand transition-colors">
                      {entry.item!.name}
                    </h4>
                    <span className="text-[10px] text-zinc-400 block tracking-wide uppercase font-sans">
                      {entry.item!.englishName}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs font-black text-primary-brand block">
                    {entry.count} orders
                  </span>
                  <span className="text-[9px] text-zinc-400 block font-mono">
                    ${(entry.count * entry.item!.price).toFixed(0)} est. rev
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <div className="bg-brand-pink-glow/60 border border-brand-outline-variant/30 p-4 rounded-2xl flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-brand text-lg">💡</span>
              <p className="text-[11px] text-on-brand-variant leading-relaxed">
                <strong>Atrium hint:</strong> High-margin tea items like the <span className="font-semibold text-primary-brand">Ceremonial Uji Matcha Latte</span> are currently trending. Consider pinning as special recommendation catalog items.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter font-sans">
        
        {/* Chart 1: Hourly Yield Distribution */}
        <div className="bg-[#FFFDF9] p-6 rounded-[24px] border border-brand-outline-variant/30 luxury-shadow space-y-4">
          <div>
            <h3 className="font-serif text-base font-bold text-[#2C2A28]">ಗಂಟೆಯ ವಿತರಣೆ • Hourly Distribution</h3>
            <p className="text-xs text-on-brand-variant">Visualise daily volume rush around lunch and diner blocks.</p>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueChartData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ac2471" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#ac2471" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#897179" fontSize={10} tickLine={false} />
                <YAxis stroke="#897179" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fffdf9', borderColor: '#ffe6f2', borderRadius: '12px' }}
                  labelStyle={{ fontWeight: 'bold', fontFamily: 'serif' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#ac2471" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Monthly Business Progress */}
        <div className="bg-[#FFFDF9] p-6 rounded-[24px] border border-brand-outline-variant/30 luxury-shadow space-y-4">
          <div>
            <h3 className="font-serif text-base font-bold text-[#2C2A28]">ಮಾಸಿಕ ವ್ಯಾಪಾರ ಬೆಳವಣಿಗೆ • Monthly Business Growth</h3>
            <p className="text-xs text-on-brand-variant">Consistent season scaling since January Kyoto release.</p>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthChartData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#897179" fontSize={10} tickLine={false} />
                <YAxis stroke="#897179" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fffdf9', borderColor: '#ffe6f2', borderRadius: '12px' }}
                  labelStyle={{ fontWeight: 'bold', fontFamily: 'serif' }}
                />
                <Bar dataKey="revenue" fill="#ac2471" radius={[8, 8, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
