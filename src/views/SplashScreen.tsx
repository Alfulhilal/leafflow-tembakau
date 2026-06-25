import React from 'react';
import { Leaf, ArrowRight, ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';

interface SplashScreenProps {
  onStart: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  return (
    <div className="relative h-screen w-screen flex flex-col justify-between bg-slate-950 overflow-hidden select-none">
      
      {/* Background Graphic Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 mix-blend-overlay"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200')` 
        }}
      ></div>

      {/* Decorative Radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-green-500/10 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Top Bar Info */}
      <div className="relative z-10 px-8 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Leaf className="h-5 w-5 text-emerald-400" />
          <span className="font-display font-bold text-white text-lg tracking-wide">LeafFlow</span>
        </div>
        <span className="text-[10px] text-emerald-400 font-bold px-2.5 py-1 rounded-full bg-emerald-950 border border-emerald-800 uppercase tracking-widest">
          UTS Digital Supply Chain v1.0
        </span>
      </div>

      {/* Center Hero Area */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-8 my-auto">
        {/* Logo circle */}
        <div className="h-28 w-28 rounded-3xl bg-gradient-to-tr from-emerald-700 via-emerald-600 to-green-400 p-0.5 shadow-2xl flex items-center justify-center animate-bounce" style={{ animationDuration: '4s' }}>
          <div className="h-full w-full bg-slate-950 rounded-[22px] flex items-center justify-center">
            <Leaf className="h-14 w-14 text-emerald-400" />
          </div>
        </div>

        {/* Headlines */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white leading-tight tracking-tight">
            Digital Tobacco Supply Chain <br />
            <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-lime-300 bg-clip-text text-transparent">
              Tembakau Madura
            </span>
          </h1>
          <p className="text-sm md:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
            Platform modern untuk transparansi harga acuan, digitalisasi transaksi penjualan tani, standarisasi Quality Control, dan monitoring logistik real-time.
          </p>
        </div>

        {/* Bullet Points */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full mt-2">
          {[
            { label: 'Transparansi Harga', desc: 'Harga pasar terverifikasi secara real-time.' },
            { label: 'Standardisasi QC', desc: 'Penilaian grade & kadar air akurat.' },
            { label: 'Pelacakan Logistik', desc: 'Tracking truk pengiriman di peta Madura.' }
          ].map((item, index) => (
            <div key={index} className="bg-slate-900/50 border border-slate-800/60 rounded-xl p-4 text-left backdrop-blur-sm">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs font-display">
                <ShieldCheck size={14} />
                <span>{item.label}</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={onStart}
          className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-full text-sm font-semibold hover:from-emerald-500 hover:to-green-400 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 transition-all duration-300 cursor-pointer shadow-xl"
        >
          <span>Mulai Aplikasi</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Footer Info */}
      <div className="relative z-10 px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-slate-900/60 text-slate-500 text-[11px]">
        <p>© 2026 LeafFlow Madura. Dikembangkan untuk Keperluan UTS Rantai Pasok Digital.</p>
        <div className="flex gap-4">
          <span className="hover:text-slate-400 cursor-pointer transition">Panduan Sistem</span>
          <span className="hover:text-slate-400 cursor-pointer transition">Kebijakan Privasi</span>
        </div>
      </div>
    </div>
  );
};
