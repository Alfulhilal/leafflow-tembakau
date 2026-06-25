import React from 'react';
import { Leaf, DollarSign, Truck, Inbox, ArrowUpRight, TrendingUp } from 'lucide-react';
import { Tembakau, Pesanan, Pengiriman, formatRupiah } from '../types';

interface StatCardsProps {
  tobaccoList: Tembakau[];
  orders: Pesanan[];
  shipments: Pengiriman[];
}

export const StatCards: React.FC<StatCardsProps> = ({ tobaccoList, orders, shipments }) => {
  // Calculations
  const totalStock = tobaccoList.reduce((acc, curr) => acc + curr.stok, 0);
  
  const totalTransaction = orders
    .filter(o => o.status === 'Selesai' || o.status === 'Dalam Pengiriman' || o.status === 'Diproses')
    .reduce((acc, curr) => acc + curr.total_harga, 0);

  const activeShipments = shipments.filter(
    s => s.status_pengiriman === 'Dalam Pengiriman' || s.status_pengiriman === 'Diproses'
  ).length;

  const pendingOrders = orders.filter(o => o.status === 'Pesanan Dibuat').length;

  const cards = [
    {
      title: 'Total Stok Tersedia',
      value: `${totalStock.toLocaleString('id-ID')} Kg`,
      desc: 'Virginia, Na Oogst, Rajangan',
      icon: Leaf,
      color: 'bg-emerald-500',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50/50 border-emerald-100',
      trend: '+12% minggu ini'
    },
    {
      title: 'Total Nilai Transaksi',
      value: formatRupiah(totalTransaction),
      desc: 'Transaksi disetujui & aktif',
      icon: DollarSign,
      color: 'bg-green-600',
      textColor: 'text-green-600',
      bgColor: 'bg-green-50/50 border-green-100',
      trend: '+8.4% bulan ini'
    },
    {
      title: 'Pengiriman Aktif',
      value: `${activeShipments} Distribusi`,
      desc: 'Sedang menuju gudang / pembeli',
      icon: Truck,
      color: 'bg-indigo-500',
      textColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50/50 border-indigo-100',
      trend: 'Truk logistik terpantau'
    },
    {
      title: 'Pesanan Masuk',
      value: `${pendingOrders} Pesanan`,
      desc: 'Menunggu verifikasi & proses',
      icon: Inbox,
      color: 'bg-amber-500',
      textColor: 'text-amber-600',
      bgColor: 'bg-amber-50/50 border-amber-100',
      trend: 'Perlu tindakan cepat'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className={`border rounded-2xl p-6 bg-white shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300 relative overflow-hidden group hover:-translate-y-0.5`}
          >
            {/* Top Row */}
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {card.title}
                </span>
                <h3 className="text-2xl font-display font-bold text-slate-900 mt-2">
                  {card.value}
                </h3>
              </div>
              <div className={`p-3 rounded-xl ${card.color} text-white shadow-lg shadow-slate-100 group-hover:scale-110 transition duration-300`}>
                <Icon size={20} />
              </div>
            </div>

            {/* Bottom Row */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">{card.desc}</span>
              <span className={`font-semibold flex items-center gap-1 ${card.textColor}`}>
                {idx < 2 && <TrendingUp size={12} />}
                {card.trend}
              </span>
            </div>
            
            {/* Subtle light bar decoration */}
            <div className={`absolute top-0 left-0 w-full h-[3px] ${card.color}`}></div>
          </div>
        );
      })}
    </div>
  );
};
