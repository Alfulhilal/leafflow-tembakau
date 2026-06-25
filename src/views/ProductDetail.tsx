import React, { useState } from 'react';
import { ChevronLeft, Leaf, Droplet, Star, BadgeAlert, ShoppingCart, MessageSquare, PhoneCall } from 'lucide-react';
import { Tembakau, formatRupiah } from '../types';

interface ProductDetailProps {
  product: Tembakau;
  onBack: () => void;
  onBuy: (item: Tembakau, qty: number) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onBuy }) => {
  const [buyQty, setBuyQty] = useState(100);
  const [showContact, setShowContact] = useState(false);

  const handleBuyClick = () => {
    onBuy(product, buyQty);
  };

  return (
    <div className="space-y-6">
      
      {/* Back button header */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 transition cursor-pointer"
      >
        <ChevronLeft size={16} />
        <span>Kembali ke Daftar Tembakau</span>
      </button>

      {/* Main product view */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8">
        
        {/* Left Column: Product Photo */}
        <div className="lg:col-span-5 space-y-4">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-100 shadow-sm relative">
            <img 
              src={product.foto} 
              alt={product.jenis_tembakau} 
              className="w-full h-full object-cover transform hover:scale-105 transition duration-500" 
            />
            {/* Floating Quality Badge */}
            <div className="absolute top-4 left-4 bg-slate-900/90 text-emerald-400 border border-slate-700/50 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
              <Star size={10} className="fill-emerald-400" />
              <span>{product.grade}</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 text-center font-medium">
            *Foto asli diambil langsung dari perkebunan binaan LeafFlow
          </p>
        </div>

        {/* Right Column: Information details */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            {/* Header info */}
            <div>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.8 rounded uppercase tracking-wider">
                Kabupaten {product.daerah_asal}
              </span>
              <h2 className="text-2xl font-display font-extrabold text-slate-900 mt-2">
                Tembakau {product.jenis_tembakau} Super
              </h2>
              <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                ID Tembakau: <span className="font-bold text-slate-500">{product.id_tembakau}</span> | Penjual: <span className="font-bold text-slate-600">{product.petani_nama || 'Petani Madura'}</span>
              </p>
            </div>

            {/* Core Agronomy Metrics */}
            <div className="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              
              <div className="text-center space-y-0.5 border-r border-slate-200">
                <div className="flex justify-center text-slate-400"><Droplet size={14} className="text-blue-500" /></div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase">Kadar Air</p>
                <p className="text-sm font-bold text-slate-800">{product.kadar_air}%</p>
              </div>

              <div className="text-center space-y-0.5 border-r border-slate-200">
                <div className="flex justify-center text-slate-400"><Star size={14} className="text-amber-500" /></div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase">Kualitas Grade</p>
                <p className="text-sm font-bold text-slate-800">{product.grade}</p>
              </div>

              <div className="text-center space-y-0.5">
                <div className="flex justify-center text-slate-400"><Leaf size={14} className="text-emerald-500" /></div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase">Stok Tersedia</p>
                <p className="text-sm font-bold text-slate-800">{product.stok.toLocaleString('id-ID')} Kg</p>
              </div>

            </div>

            {/* Price label */}
            <div className="pt-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Harga Per Kilogram</span>
              <p className="text-3xl font-display font-extrabold text-emerald-700 mt-0.5">
                {formatRupiah(product.harga_perkg)}
                <span className="text-xs font-semibold text-slate-400">/Kg</span>
              </p>
            </div>

            {/* Description */}
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Deskripsi Produk</span>
              <p className="text-xs text-slate-500 leading-relaxed">
                {product.deskripsi || 'Tidak ada deskripsi tambahan untuk produk ini. Tembakau dikemas rapi dalam kemasan karung anyaman standar industri rokok nasional.'}
              </p>
            </div>
          </div>

          {/* Action box: Contact or Buy */}
          <div className="border-t border-slate-100 pt-6 flex flex-col md:flex-row gap-4">
            
            {/* Left Button: Contact */}
            <div className="flex-1 relative">
              <button
                onClick={() => setShowContact(!showContact)}
                className="w-full flex items-center justify-center gap-2 py-3 border-2 border-slate-200 hover:border-slate-300 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition cursor-pointer"
              >
                <MessageSquare size={14} />
                <span>Hubungi Penjual</span>
              </button>

              {showContact && (
                <div className="absolute bottom-14 left-0 right-0 bg-white border border-slate-200 rounded-xl shadow-xl p-4 z-20 animate-in fade-in slide-in-from-bottom-2">
                  <h5 className="font-bold text-slate-800 text-xs mb-2">Kontak Hubung Petani</h5>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Nama:</span>
                      <span className="font-bold text-slate-700">{product.petani_nama || 'Pak Joko'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Whatsapp:</span>
                      <span className="font-bold text-emerald-600">0812-3456-7890</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Alamat:</span>
                      <span className="font-bold text-slate-600 truncate max-w-40">Kab. {product.daerah_asal}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      alert('Menghubungkan ke Whatsapp Petani...');
                      setShowContact(false);
                    }}
                    className="w-full mt-3 flex items-center justify-center gap-1.5 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100 rounded-lg text-[10px] font-bold cursor-pointer"
                  >
                    <PhoneCall size={10} />
                    <span>Telepon Whatsapp</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right Form: Buy Input */}
            <div className="flex-2 flex gap-2">
              <div className="w-24 shrink-0 relative">
                <input
                  type="number"
                  value={buyQty}
                  onChange={(e) => setBuyQty(Math.min(product.stok, Math.max(1, Number(e.target.value))))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-3.5 text-xs font-bold text-center text-slate-800 focus:outline-none focus:border-emerald-500"
                  placeholder="Jumlah"
                />
                <span className="absolute right-2 top-3.5 text-[9px] text-slate-400 font-bold">Kg</span>
              </div>
              
              <button
                onClick={handleBuyClick}
                disabled={product.stok <= 0}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-white rounded-xl text-xs font-semibold shadow-lg active:scale-95 transition cursor-pointer ${
                  product.stok <= 0 
                    ? 'bg-slate-300 shadow-none cursor-not-allowed' 
                    : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-900/10'
                }`}
              >
                <ShoppingCart size={14} />
                <span>{product.stok <= 0 ? 'Stok Habis' : 'Beli Sekarang'}</span>
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
