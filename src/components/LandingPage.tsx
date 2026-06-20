import { 
  Coffee, 
  Utensils, 
  Sparkles, 
  QrCode, 
  TrendingUp, 
  Smartphone, 
  ChevronRight, 
  Check, 
  MapPin, 
  Play, 
  Layers
} from 'lucide-react';

interface LandingPageProps {
  onNavigateToDemo: (subView?: 'menu' | 'kitchen' | 'owner') => void;
}

export default function LandingPage({ onNavigateToDemo }: LandingPageProps) {
  return (
    <div className="relative min-h-screen text-[#2C2A28] font-sans pb-16 overflow-hidden">
      
      {/* Decorative Tree Branch Overlay on Right (Large screens) */}
      <div className="absolute right-0 top-0 h-full w-1/2 hidden lg:block pointer-events-none z-10 overflow-hidden">
        <img 
          alt="Cherry Blossom Tree" 
          className="h-full w-auto object-contain object-right transform scale-105 origin-right opacity-90 select-none" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuwrEBlRPKSYo9tIAzp2mJA7JaMft8DntUZRR02BXZwX1lDBMbGdf70mnH0u7xrqEJoHFEJ7c7dtqnBHsGKFuBHw76cmG5knG7Tp2q73C629ZvIQ7CqC5tb4mD-E5tWun6ntmdKGSiSXEZ2udzbrS1qN9q9-oKot6UiOVS-y5sgVhWCxZAu8rPKbj7UWnAEexP1RpEatiD0sBamYL7-VKXBVf6Mu6saXR15h7Lfci-6FhIzwDWtkkInb3nSGnrnnj58r0AV0dKQn5e"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-12 z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 w-full">
          <div className="max-w-2xl space-y-6">
            
            {/* Kyto badge banner */}
            <div className="inline-flex items-center gap-2 bg-[#ffe6f2] border border-brand-outline-variant/40 px-4 py-1.5 rounded-full">
              <Sparkles className="text-[#ac2471]" size={14} />
              <span className="text-[#ac2471] font-semibold text-xs uppercase tracking-widest leading-none font-sans">
                Kyoto-Inspired Excellence
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif font-bold text-5xl md:text-6xl text-[#2C2A28] leading-[1.1] tracking-tight">
              The Complete Restaurant Operating System
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-zinc-600 leading-relaxed max-w-xl font-sans font-light">
              From QR ordering and kitchen management to billing, analytics, and loyalty — everything your café needs to create beautiful customer experiences.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center pt-3 font-sans">
              <button 
                onClick={() => onNavigateToDemo('menu')}
                className="bg-primary-brand text-white font-serif font-bold tracking-wide px-8 py-4 rounded-full shadow-lg hover:opacity-90 bounce-effect cursor-pointer"
              >
                Launch Live Demo Hub
              </button>
              <button 
                onClick={() => onNavigateToDemo()}
                className="border border-[#ac2471] text-[#ac2471] hover:bg-[#ffe6f2]/20 font-medium px-8 py-4 rounded-full transition-colors font-sans duration-200 cursor-pointer flex items-center gap-2"
              >
                <Play size={15} />
                <span>Explore Features</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-20 bg-brand-container-low/40 border-y border-brand-outline-variant/20 relative z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight">Harmony in Every Detail</h2>
            <p className="text-zinc-500 font-sans md:text-base">
              Technology should feel invisible, supporting your culinary craft without stealing the spotlight.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Bento Card 1: QR Ordering */}
            <div className="md:col-span-2 bg-[#FFFDF9] p-8 md:p-10 rounded-[24px] border border-brand-outline-variant/20 luxury-shadow relative overflow-hidden group hover:border-[#ac2471]/30 transition duration-300">
              <div className="absolute right-6 top-6 opacity-5 group-hover:scale-105 transition-transform duration-500 text-primary-brand">
                <QrCode size={120} />
              </div>
              <div className="relative z-10 h-full flex flex-col justify-between space-y-8">
                <div>
                  <div className="w-10 h-10 rounded-full bg-brand-pink-glow flex items-center justify-center text-primary-brand mb-4">
                    <QrCode size={18} />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-2">QR Ordering System</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
                    Let guests browse, select modifiers, and request orders directly from their tables using an interface as clean and tactile as your hand-made paper menus.
                  </p>
                </div>
                
                <div className="border-t border-brand-outline-variant/20 pt-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                  <div className="space-y-1.5 text-xs text-zinc-600 font-sans">
                    <div className="flex items-center gap-1.5">
                      <Check size={12} className="text-primary-brand font-bold" />
                      <span>Instant tableside order sync</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check size={12} className="text-primary-brand font-bold" />
                      <span>Handcrafted organic modifiers</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => onNavigateToDemo('menu')}
                    className="bg-primary-brand/10 hover:bg-primary-brand/20 text-primary-brand font-sans text-xs font-semibold py-2 px-4 rounded-full transition"
                  >
                    Test Menu View →
                  </button>
                </div>
              </div>
            </div>

            {/* Bento Card 2: Kitchen Display */}
            <div className="bg-[#FFFDF9] p-8 rounded-[24px] border border-brand-outline-variant/20 luxury-shadow flex flex-col justify-between group hover:border-[#ac2471]/30 transition duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-[#f2ede9] flex items-center justify-center text-zinc-700 mb-4">
                  <Utensils size={18} />
                </div>
                <h3 className="font-serif text-xl font-bold">Kitchen Coordinator</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">
                  Quiet, prioritized slip coordination for your culinary team. Zero loud bell rings, pure visual harmony.
                </p>
                
                {/* Visual simulator mock */}
                <div className="bg-brand-container-low border border-brand-outline-variant/30 h-20 rounded-xl p-3 flex flex-col justify-center gap-2">
                  <div className="w-full h-1.5 bg-primary-brand/20 rounded-full">
                    <div className="w-3/4 h-full bg-primary-brand rounded-full"></div>
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                    <span>Menu: 2 items prep</span>
                    <span className="text-primary-brand font-bold">Table 2</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => onNavigateToDemo('kitchen')}
                className="w-full text-center bg-[#f2ede9] hover:bg-neutral-100 text-zinc-700 font-sans text-xs font-medium py-2.5 rounded-full transition mt-6"
              >
                Inspect KDS Flow →
              </button>
            </div>

            {/* Bento Card 3: Analytics */}
            <div className="bg-[#FFFDF9] p-8 rounded-[24px] border border-brand-outline-variant/20 luxury-shadow flex flex-col justify-between group hover:border-[#ac2471]/30 transition duration-300">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-700 mb-4">
                  <TrendingUp size={18} />
                </div>
                <h3 className="font-serif text-xl font-bold">Zen Command</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">
                  See revenue rise, understand peak hours, and check active table map occupancy through a lens of total operational clarity.
                </p>
                
                {/* Visual chart mock inside card */}
                <div className="flex gap-1 items-end h-20 bg-brand-container-low border border-brand-outline-variant/30 rounded-xl p-3">
                  <div className="flex-1 bg-[#ff69b4]/20 h-[30%] rounded-md"></div>
                  <div className="flex-1 bg-[#ff69b4]/40 h-[60%] rounded-md"></div>
                  <div className="flex-1 bg-primary-brand h-[90%] rounded-md"></div>
                  <div className="flex-1 bg-[#ff69b4]/50 h-[50%] rounded-md"></div>
                </div>
              </div>

              <button 
                onClick={() => onNavigateToDemo('owner')}
                className="w-full text-center bg-[#f2ede9] hover:bg-neutral-100 text-zinc-700 font-sans text-xs font-medium py-2.5 rounded-full transition mt-6"
              >
                Open Analytics Console →
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Product Highlight / Screenshots Mockup */}
      <section className="py-24 bg-[#FAF7F2]/60 z-20 relative">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            {/* Left side detail */}
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="space-y-3">
                <h2 className="font-serif text-3xl md:text-4xl font-bold">Designed for Tranquil Operations</h2>
                <p className="text-lg text-zinc-500 leading-relaxed font-sans font-light">
                  We believe that restaurant software should be as hospitable as the staff that uses it. RestOS brings a profound sense of Zen to the rush of peak hours.
                </p>
              </div>

              <div className="space-y-6">
                
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-white border border-brand-outline-variant/30 flex items-center justify-center shrink-0 luxury-shadow">
                    <Smartphone className="text-primary-brand" size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-lg">Customer QR View</h4>
                    <p className="text-zinc-500 text-sm max-w-md">
                      A beautifully spaced, image-rich menu browser that acts as an extensions of your café's beautiful atmosphere.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-white border border-brand-outline-variant/30 flex items-center justify-center shrink-0 luxury-shadow">
                    <Layers className="text-primary-brand" size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-lg">Owner Dashboard</h4>
                    <p className="text-zinc-500 text-sm max-w-md">
                      Interactive layout controls to track client flow, look at seating capacities, and watch live sales updates.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right side layered image mockups */}
            <div className="w-full lg:w-1/2 relative flex justify-center py-6">
              <div className="relative w-full max-w-[460px] aspect-square">
                
                {/* Main Screen (Behind) */}
                <div className="absolute inset-0 bg-white rounded-[32px] luxury-shadow border border-brand-outline-variant/40 overflow-hidden z-20 transform -rotate-3 hover:translate-x-[-10px] hover:rotate-[-1deg] transition-all duration-500">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="A clean software dashboard interface"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9gE0cz6y4X_pd_TWZP2IRFDXB0ceN5v70uwtAhX6i4wbliGng1CJ9tzeRQ2N0Rrhfsa7ZfAHM78ScxXlIQyhNwbFrbB5rnIxcZZ4ZEtZcPfsCSF0DRmzHjHXr6G938v_beN_-FNduUBbVF5f-0rlndc7p9jxzzg6-8tTJuv4qL7auEHgu1M4D6o-ge3EB1LvXMbC5-KmEoslbK57Y1TAN2S6z8Z6Ujt6YjZZ4tKmt7kQKpOve9zcD2-UPsbRzdckhkIeUN0uVZgL4"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Secondary Phone Mockup (Front) */}
                <div className="absolute bottom-[-24px] right-[-16px] w-[210px] aspect-[9/19] bg-white rounded-[24px] luxury-shadow border-[5px] border-[#2C2A28] overflow-hidden z-30 transform rotate-6 hover:-translate-y-2 hover:rotate-3 transition-all duration-500">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Boutique restaurant menu interface"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqN3j8OWVPOrthhMzEbEPNE3mCMk6I2VXDga220Be3Za-azUkokLnFj6MEyIBwXsS8BzvOwIIX27XW6ZG_QTTidy9QQ62gYRerYDiBrRWMj4zHangk1eci4FfGCjykB5fQcz9McTJz_QKA-IQKKYqRkxe8BTo2R2Z5bRp0ekg_5tr2zK1R3NRk0qV2brIIW1kMUtsoUSUI6ZHdG9K1YZFywy3H3lU9oTZNjH4y6njDL7yX5i6zT98TPNmknQJQ_Hp-0as30MFSo8FY"
                    referrerPolicy="no-referrer"
                  />
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Final Call To Action */}
      <section className="py-24 relative overflow-hidden bg-brand-surface border-t border-brand-outline-variant/20 z-20">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">Ready to Elevate Your Hospitality?</h2>
          <p className="text-zinc-500 font-sans text-base max-w-xl mx-auto">
            Join the world's most beautiful cafés, artisanal bakeries and premium tearooms. Request your live RestOS setup today.
          </p>
          <div>
            <button 
              onClick={() => onNavigateToDemo('menu')}
              className="bg-[#ac2471] hover:opacity-95 text-white font-serif font-bold text-base py-4 px-10 rounded-full tracking-wide shadow-md bounce-effect cursor-pointer"
            >
              Start Kyoto Simulation
            </button>
          </div>
          <p className="text-xs text-zinc-400 italic">No credit card required. High-fidelity playground active.</p>
        </div>
      </section>

    </div>
  );
}
