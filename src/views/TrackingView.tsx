import React, { useState } from 'react';
import { InteractiveMap } from '../components/InteractiveMap';
import { Pengiriman, Pesanan, Role } from '../types';
import { Truck, MapPin, CheckCircle2, ChevronRight, ShieldAlert } from 'lucide-react';

interface TrackingViewProps {
  currentUser: { id_user: string; nama: string; role: Role; email: string };
  shipments: Pengiriman[];
  orders: Pesanan[];
  onUpdateStatus: (id_pengiriman: string, newStatus: any) => void;
}

export const TrackingView: React.FC<TrackingViewProps> = ({
  currentUser,
  shipments,
  orders,
  onUpdateStatus
}) => {
  const [selectedShipmentId, setSelectedShipmentId] = useState(shipments[1]?.id_pengiriman || shipments[0]?.id_pengiriman || '');

  const activeShipment = shipments.find(s => s.id_pengiriman === selectedShipmentId) || shipments[0];

  // Helper to map order details
  const getOrderDetails = (pesananId: string) => {
    const ord = orders.find(o => o.id_pesanan === pesananId);
    return ord ? `${ord.pembeli_nama} (${ord.tanggal.split(' ')[0]})` : 'Detail tidak ditemukan';
  };

  const handleStatusChange = (id: string, stat: any, loc: string, eta: string) => {
    onUpdateStatus(id, { status_pengiriman: stat, lokasi_terkini: loc, estimasi_tiba: eta });
  };

  return (
    <div className="space-y-6">
      
      {/* Introduction */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-800 font-display">Monitoring Distribusi & Logistik</h3>
        <p className="text-xs text-slate-400 mt-1">Lacak pergerakan angkutan logistik tembakau dari pengepul lokal di Madura menuju gudang industri rokok nasional secara real-time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Shipment List selector */}
        <div className="lg:col-span-4 space-y-4">
          <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">
            Daftar Pengiriman Aktif
          </span>
          
          <div className="space-y-3">
            {shipments.map((ship) => {
              const isActive = ship.id_pengiriman === selectedShipmentId;
              return (
                <button
                  key={ship.id_pengiriman}
                  onClick={() => setSelectedShipmentId(ship.id_pengiriman)}
                  className={`w-full text-left p-4.5 border rounded-2xl transition duration-200 cursor-pointer flex items-center justify-between group ${
                    isActive 
                      ? 'border-emerald-500 bg-emerald-50/20 shadow-md shadow-emerald-900/5' 
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                  }`}
                >
                  <div className="min-w-0 flex-1 pr-3">
                    <div className="flex items-center gap-2">
                      <Truck size={14} className={isActive ? 'text-emerald-600' : 'text-slate-400 group-hover:text-emerald-500'} />
                      <span className="text-xs font-bold text-slate-800">{ship.id_pengiriman}</span>
                      <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full ${
                        ship.status_pengiriman === 'Selesai' 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : ship.status_pengiriman === 'Dalam Pengiriman'
                          ? 'bg-blue-100 text-blue-800 animate-pulse'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {ship.status_pengiriman.replace('Pesanan ', '')}
                      </span>
                    </div>
                    
                    <p className="text-[10px] text-slate-400 truncate mt-1">
                      Order: {getOrderDetails(ship.id_pesanan)}
                    </p>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5 truncate">
                      Lokasi: {ship.lokasi_terkini}
                    </p>
                  </div>
                  
                  <ChevronRight size={14} className={`text-slate-300 transition group-hover:translate-x-0.5 ${isActive ? 'text-emerald-500' : ''}`} />
                </button>
              );
            })}
          </div>

          {/* Quick status update controller for DEMO presentation */}
          {(currentUser.role === 'Gudang' || currentUser.role === 'Admin') && activeShipment && (
            <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-md space-y-4">
              <h5 className="font-display font-bold text-xs flex items-center gap-1.5 text-emerald-400">
                <ShieldAlert size={14} />
                <span>Simulasi Logistik (Aktor Gudang/Admin)</span>
              </h5>
              <p className="text-[9px] text-slate-400 leading-normal">
                Ubah status pengiriman logistik <span className="font-bold text-slate-200">{activeShipment.id_pengiriman}</span> secara langsung untuk melihat pergerakan kendaraan di peta.
              </p>
              
              <div className="grid grid-cols-2 gap-2 text-[10px] font-bold">
                <button
                  onClick={() => handleStatusChange(activeShipment.id_pengiriman, 'Diproses', 'Guluk-Guluk, Sumenep', '1 Hari Lagi')}
                  disabled={activeShipment.status_pengiriman === 'Diproses'}
                  className="p-2 border border-slate-700 hover:border-slate-500 rounded-lg text-center disabled:opacity-40 transition cursor-pointer"
                >
                  Set: Diproses
                </button>
                <button
                  onClick={() => handleStatusChange(activeShipment.id_pengiriman, 'Dalam Pengiriman', 'Transit Sampang', '3 Jam Lagi')}
                  disabled={activeShipment.status_pengiriman === 'Dalam Pengiriman'}
                  className="p-2 border border-slate-700 hover:border-slate-500 rounded-lg text-center disabled:opacity-40 transition cursor-pointer"
                >
                  Set: Pengiriman
                </button>
                <button
                  onClick={() => handleStatusChange(activeShipment.id_pengiriman, 'Tiba di Gudang', 'Pemeriksaan Bangkalan', '30 Menit')}
                  disabled={activeShipment.status_pengiriman === 'Tiba di Gudang'}
                  className="p-2 border border-slate-700 hover:border-slate-500 rounded-lg text-center disabled:opacity-40 transition cursor-pointer"
                >
                  Set: Tiba Gudang
                </button>
                <button
                  onClick={() => handleStatusChange(activeShipment.id_pengiriman, 'Selesai', 'Pabrik Surabaya', 'Tiba')}
                  disabled={activeShipment.status_pengiriman === 'Selesai'}
                  className="p-2 bg-emerald-600 hover:bg-emerald-500 border-none rounded-lg text-center disabled:opacity-40 transition cursor-pointer"
                >
                  Set: Selesai
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Tracking Map */}
        <div className="lg:col-span-8">
          {activeShipment ? (
            <InteractiveMap activeShipment={activeShipment} />
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 shadow-sm text-center text-slate-400 font-semibold">
              Pilih salah satu nomor pengiriman di panel kiri.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
