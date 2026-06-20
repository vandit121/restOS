import { Leaf, Users, Shield, Heart } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="relative min-h-screen text-[#2C2A28] font-sans pb-16 overflow-hidden">
      <section className="relative min-h-[60vh] flex items-center pt-24 pb-12 z-20 bg-brand-pink-glow/20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 w-full">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#ffe6f2] border border-brand-outline-variant/40 px-4 py-1.5 rounded-full">
              <Leaf className="text-[#ac2471]" size={14} />
              <span className="text-[#ac2471] font-semibold text-xs uppercase tracking-widest leading-none font-sans">
                Our Story
              </span>
            </div>

            <h1 className="font-serif font-bold text-5xl md:text-6xl text-[#2C2A28] leading-[1.1] tracking-tight">
              Crafting Hospitality of Tomorrow
            </h1>

            <p className="text-lg md:text-xl text-zinc-600 leading-relaxed max-w-xl font-sans font-light">
              We started RestOS with a simple belief: technology in a restaurant should be invisible, enabling chefs and staff to focus purely on creating unforgettable culinary experiences.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 relative z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#FFFDF9] p-8 rounded-[24px] border border-brand-outline-variant/20 luxury-shadow flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-pink-glow flex items-center justify-center text-primary-brand">
                <Users size={24} />
              </div>
              <h3 className="font-serif text-2xl font-bold">Community First</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                We build tools that empower local communities, connecting diners with the best artisanal culinary creators in their neighborhood.
              </p>
            </div>
            
            <div className="bg-[#FFFDF9] p-8 rounded-[24px] border border-brand-outline-variant/20 luxury-shadow flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-container-high flex items-center justify-center text-zinc-700">
                <Shield size={24} />
              </div>
              <h3 className="font-serif text-2xl font-bold">Reliable & Secure</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Your data and operations are protected by enterprise-grade security, allowing you to run your business with complete peace of mind.
              </p>
            </div>

            <div className="bg-[#FFFDF9] p-8 rounded-[24px] border border-brand-outline-variant/20 luxury-shadow flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-700">
                <Heart size={24} />
              </div>
              <h3 className="font-serif text-2xl font-bold">Made with Love</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Every pixel, every interaction, and every feature is crafted with deep respect for the hospitality industry and its hardworking people.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
