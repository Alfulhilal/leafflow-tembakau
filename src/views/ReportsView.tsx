import React, { useState } from 'react';
import { 
  FileText, 
  FileSpreadsheet, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Download,
  Calendar,
  Search,
  CheckCircle2
} from 'lucide-react';
import { Tembakau, Pesanan, Transaksi, formatRupiah } from '../types';

interface ReportsViewProps {
  tobaccoList: Tembakau[];
  orders: Pesanan[];
  transactions: Transaksi[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({ tobaccoList, orders, transactions }) => {
  const [startDate, setStartDate] = useState('2026-06-01');
  const [endDate, setEndDate] = useState('2026-06-30');
  const [searchTerm, setSearchTerm] = useState('');
  const [exportFeedback, setExportFeedback] = useState('');

  // Calculations
  const totalVolume = tobaccoList.reduce((acc, curr) => acc + curr.stok, 0);
  const totalValue = orders.reduce((acc, curr) => acc + curr.total_harga, 0);
  const successTxCount = orders.filter(o => o.status === 'Selesai').length;

  const handleExport = (type: 'PDF' | 'Excel') => {
    setExportFeedback(`Mengekspor laporan Rantai Pasok format ${type}...`);
    setTimeout(() => {
      setExportFeedback(`Sukses! Laporan_LeafFlow_${startDate}_s.d_${endDate}.${type.toLowerCase()} telah diunduh.`);
      setTimeout(() => {
        setExportFeedback('');
      }, 3000);
    }, 1500);
  };

  const getOrderStatusColor = (status: string) => {
    switch (status) {
      case 'Selesai':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Dalam Pengiriman':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Diproses':
        return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'Dibatalkan':
        return 'bg-red-50 text-red-700 border-red-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Introduction */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-800 font-display">Laporan & Rekapitulasi Rantai Pasok</h3>
          <p className="text-xs text-slate-400 mt-1">Dapatkan data terperinci mengenai volume transaksi tembakau Madura, status pembayaran, serta ekspor file rekapitulasi.</p>
        </div>

        {/* Export Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => handleExport('PDF')}
            className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-red-700 border border-red-100 hover:bg-red-100 font-semibold text-xs rounded-xl transition cursor-pointer"
          >
            <FileText size={14} />
            <span>Export PDF</span>
          </button>
          <button
            onClick={() => handleExport('Excel')}
            className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100 font-semibold text-xs rounded-xl transition cursor-pointer"
          >
            <FileSpreadsheet size={14} />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {exportFeedback && (
        <div className="p-4 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-semibold border border-emerald-100 flex items-center gap-2 animate-pulse">
          <Download size={16} />
          <span>{exportFeedback}</span>
        </div>
      )}

      {/* Date Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-600">
          <Calendar size={12} />
          <span>Dari:</span>
          <input 
            type="date" 
            value={startDate} 
            onChange={(e) => setStartDate(e.target.value)} 
            className="bg-transparent focus:outline-none text-slate-800 font-bold"
          />
        </div>

        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-600">
          <Calendar size={12} />
          <span>Sampai:</span>
          <input 
            type="date" 
            value={endDate} 
            onChange={(e) => setEndDate(e.target.value)} 
            className="bg-transparent focus:outline-none text-slate-800 font-bold"
          />
        </div>

        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-600 flex-1 max-w-xs">
          <Search size={12} />
          <input 
            type="text" 
            placeholder="Cari transaksi..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent focus:outline-none text-slate-800 w-full text-xs font-medium"
          />
        </div>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Perputaran Modal Rantai Pasok</span>
            <h4 className="text-xl font-display font-extrabold text-slate-900 mt-1">{formatRupiah(totalValue)}</h4>
            <span className="text-[9px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-1">
              <TrendingUp size={10} />
              +14% dari target UTS
            </span>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
            <DollarSign size={20} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Volume Sirkulasi Stok</span>
            <h4 className="text-xl font-display font-extrabold text-slate-900 mt-1">{(totalVolume/1000).toFixed(1)} Ton</h4>
            <span className="text-[9px] text-slate-500 font-medium mt-1 block">Tembakau Madura kering di gudang</span>
          </div>
          <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600">
            <FileSpreadsheet size={20} />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tingkat Kelancaran Distribusi</span>
            <h4 className="text-xl font-display font-extrabold text-slate-900 mt-1">{(successTxCount/orders.length * 100).toFixed(0)}% Pengiriman</h4>
            <span className="text-[9px] text-slate-500 font-medium mt-1 block">Pesanan tiba tepat waktu di tujuan</span>
          </div>
          <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
            <CheckCircle2 size={20} />
          </div>
        </div>

      </div>

      {/* Transaction Log Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h4 className="font-display font-bold text-slate-800 text-sm">Riwayat Pembayaran & Transaksi Log</h4>
          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
            Total Record: {orders.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                <th className="px-6 py-4">ID Transaksi</th>
                <th className="px-6 py-4">ID Order</th>
                <th className="px-6 py-4">Pembeli</th>
                <th className="px-6 py-4">Metode Bayar</th>
                <th className="px-6 py-4">Tanggal Pembayaran</th>
                <th className="px-6 py-4 text-right">Total Transaksi</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {orders.map((ord) => {
                const tx = transactions.find(t => t.id_pesanan === ord.id_pesanan);
                return (
                  <tr key={ord.id_pesanan} className="hover:bg-slate-50/40 transition">
                    
                    <td className="px-6 py-4 font-bold text-slate-800">
                      {tx?.id_transaksi || '-'}
                    </td>
                    
                    <td className="px-6 py-4 font-semibold text-slate-500">
                      {ord.id_pesanan}
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {ord.pembeli_nama || 'Industri'}
                    </td>

                    <td className="px-6 py-4 text-slate-500">
                      {tx?.metode_bayar || 'Belum Dibayar'}
                    </td>

                    <td className="px-6 py-4 text-slate-500">
                      {tx?.tanggal_bayar || '-'}
                    </td>

                    <td className="px-6 py-4 text-right font-bold text-slate-900">
                      {formatRupiah(ord.total_harga)}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center">
                        <span className={`inline-block px-2 py-0.5 rounded-full border text-[9px] font-bold ${getOrderStatusColor(ord.status)}`}>
                          {ord.status}
                        </span>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
