import React from 'react';
import { StatCards } from '../components/StatCards';
import { AnalyticsCharts } from '../components/AnalyticsCharts';
import { Tembakau, Pesanan, Pengiriman, Role } from '../types';
import { 
  ArrowRight, 
  Leaf, 
  ClipboardCheck, 
  Truck, 
  HelpCircle,
  Clock,
  ExternalLink
} from 'lucide-react';

interface DashboardViewProps {
  currentUser: { nama: string; role: Role; email: string };
  tobaccoList: Tembakau[];
  orders: Pesanan[];
  shipments: Pengiriman[];
  setActiveTab: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentUser,
  tobaccoList,
  orders,
  shipments,
  setActiveTab
}) => {
  
  // Custom CTA Banner content by role
  const renderRoleCTA = () => {
    switch (currentUser.role) {
      case 'Petani':
        return (
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden border border-emerald-700/30">
            <div className="absolute right-0 bottom-[-20px] opacity-10 pointer-events-none">
              <Leaf size={160} />
            </div>
            <div className="space-y-1 relative z-10">
              <h3 className="font-display font-bold text-lg">Catat Hasil Panen Baru Anda!</h3>
              <p className="text-xs text-emerald-300">Tambahkan tembakau yang baru dikeringkan ke dalam sistem untuk dipromosikan ke pengepul lokal.</p>
            </div>
            <button
              onClick={() => setActiveTab('Input Panen')}
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-xs rounded-xl shadow-lg shadow-emerald-900/40 active:scale-95 transition cursor-pointer flex items-center gap-1.5 shrink-0 relative z-10"
            >
              <span>Input Panen</span>
              <ArrowRight size={12} />
            </button>
          </div>
        );
      case 'Pengepul':
        return (
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden border border-emerald-700/30">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg">Kelola Stok & Hubungi Petani</h3>
              <p className="text-xs text-emerald-300">Lihat daftar tembakau terbaru yang diunggah petani Madura dan beli langsung untuk memperbesar stok lokal Anda.</p>
            </div>
            <button
              onClick={() => setActiveTab('tembakau')}
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-xs rounded-xl shadow-lg shadow-emerald-900/40 active:scale-95 transition cursor-pointer flex items-center gap-1.5 shrink-0"
            >
              <span>Jelajahi Tembakau</span>
              <ArrowRight size={12} />
            </button>
          </div>
        );
      case 'Gudang':
        return (
          <div className="bg-gradient-to-r from-teal-800 to-teal-950 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden border border-teal-700/30">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg">Pemeriksaan Kualitas (Quality Control)</h3>
              <p className="text-xs text-teal-300">Ada tembakau masuk yang memerlukan validasi grade, pengecekan kadar air, dan persetujuan gudang.</p>
            </div>
            <button
              onClick={() => setActiveTab('Quality Control')}
              className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-white font-semibold text-xs rounded-xl shadow-lg active:scale-95 transition cursor-pointer flex items-center gap-1.5 shrink-0"
            >
              <span>Verifikasi QC</span>
              <ArrowRight size={12} />
            </button>
          </div>
        );
      case 'Industri':
        return (
          <div className="bg-gradient-to-r from-blue-800 to-blue-950 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden border border-blue-700/30">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg">Beli Bahan Baku & Pantau Logistik</h3>
              <p className="text-xs text-blue-300">Cari stok tembakau grade unggul yang telah lulus uji QC dan monitor pengiriman truk secara real-time ke pabrik Anda.</p>
            </div>
            <button
              onClick={() => setActiveTab('tembakau')}
              className="px-5 py-2.5 bg-blue-500 hover:bg-blue-400 text-white font-semibold text-xs rounded-xl shadow-lg active:scale-95 transition cursor-pointer flex items-center gap-1.5 shrink-0"
            >
              <span>Beli Tembakau</span>
              <ArrowRight size={12} />
            </button>
          </div>
        );
      case 'Admin':
        return (
          <div className="bg-gradient-to-r from-indigo-800 to-indigo-950 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden border border-indigo-700/30">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg">Kelola Harga Acuan Dinas Perkebunan</h3>
              <p className="text-xs text-indigo-300">Kelola regulasi harga acuan tembakau Virginia, Na Oogst, dan Rajangan untuk melindungi nilai jual petani Madura.</p>
            </div>
            <button
              onClick={() => setActiveTab('laporan')}
              className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-xs rounded-xl shadow-lg active:scale-95 transition cursor-pointer flex items-center gap-1.5 shrink-0"
            >
              <span>Kelola Harga & Laporan</span>
              <ArrowRight size={12} />
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  // Modern Feed of Recent Activities
  const recentActivities = [
    {
      id: 1,
      title: 'Unggah Panen Baru',
      user: 'Pak Slamet (Petani)',
      desc: 'Memasukkan 1.200 Kg tembakau Virginia di Kadur, Pamekasan.',
      time: '10 Menit Lalu',
      icon: Leaf,
      bg: 'bg-emerald-50 text-emerald-600'
    },
    {
      id: 2,
      title: 'Pemeriksaan QC',
      user: 'Agus Salim (Gudang)',
      desc: 'Meluluskan QC Virginia T-001 dengan kadar air 12% (Grade A).',
      time: '1 Jam Lalu',
      icon: ClipboardCheck,
      bg: 'bg-teal-50 text-teal-600'
    },
    {
      id: 3,
      title: 'Dispatched Logistik',
      user: 'Sopir Truk (B 9245 WDA)',
      desc: 'Truk bermuatan Tembakau Pamekasan sedang transit di Suramadu.',
      time: '3 Jam Lalu',
      icon: Truck,
      bg: 'bg-blue-50 text-blue-600'
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Dynamic Role Banner */}
      {renderRoleCTA()}

      {/* 2. Stat Tiles */}
      <StatCards tobaccoList={tobaccoList} orders={orders} shipments={shipments} />

      {/* 3. Analytics Graphs Section */}
      <AnalyticsCharts tobaccoList={tobaccoList} orders={orders} />

      {/* 4. Bottom Grid: Recent Activity & Info Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Activity Feed */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-sm font-bold text-slate-800 font-display">Aktivitas Terkini Rantai Pasok</h4>
            <button 
              onClick={() => setActiveTab('pesanan')}
              className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 hover:underline cursor-pointer"
            >
              <span>Semua Riwayat</span>
              <ExternalLink size={10} />
            </button>
          </div>

          <div className="space-y-5">
            {recentActivities.map((act) => {
              const Icon = act.icon;
              return (
                <div key={act.id} className="flex gap-4 items-start hover:bg-slate-50/50 p-2.5 rounded-xl transition duration-150">
                  <div className={`p-2.5 rounded-xl ${act.bg} shrink-0`}>
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between items-center">
                      <p className="text-xs font-bold text-slate-800">{act.title}</p>
                      <span className="text-[9px] text-slate-400 font-semibold flex items-center gap-1">
                        <Clock size={8} />
                        {act.time}
                      </span>
                    </div>
                    <p className="text-[10px] font-semibold text-emerald-700 mt-0.5">{act.user}</p>
                    <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{act.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* System Guidance Panel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-800 font-display flex items-center gap-1.5">
              <HelpCircle size={16} className="text-emerald-600" />
              <span>Panduan Alur Sistem</span>
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              LeafFlow memfasilitasi transaksi tembakau Madura dengan alur sebagai berikut:
            </p>
            
            <div className="space-y-3.5 pt-2">
              {[
                { step: '1', title: 'Farmer (Petani)', text: 'Input hasil panen & foto, tentukan grade awal.' },
                { step: '2', title: 'Warehouse (Gudang)', text: 'Validasi grade, tes kadar air, dan setujui QC.' },
                { step: '3', title: 'Manufacturer (Industri)', text: 'Beli hasil panen ber-QC & lakukan pembayaran.' },
                { step: '4', title: 'Logistics (Pengiriman)', text: 'Lacak pengiriman truk secara real-time di peta.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="h-5 w-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center font-bold text-[9px] text-emerald-700 shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h5 className="text-[10px] font-bold text-slate-700">{item.title}</h5>
                    <p className="text-[9px] text-slate-400 mt-0.5">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="pt-4 border-t border-slate-100 text-center">
            <span className="text-[9px] text-slate-400 font-medium italic">
              Perspektif dapat diubah melalui menu kanan atas.
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
