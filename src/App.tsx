import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { SplashScreen } from './views/SplashScreen';
import { LoginPage } from './views/LoginPage';
import { DashboardView } from './views/DashboardView';
import { TobaccoList } from './views/TobaccoList';
import { ProductDetail } from './views/ProductDetail';
import { HarvestInput } from './views/HarvestInput';
import { TrackingView } from './views/TrackingView';
import { QualityControl } from './views/QualityControl';
import { ReportsView } from './views/ReportsView';

import { 
  User, 
  Tembakau, 
  Pesanan, 
  DetailPesanan, 
  Pengiriman, 
  Transaksi, 
  Role,
  formatRupiah
} from './types';
import { 
  initialUsers, 
  initialTobacco, 
  initialOrders, 
  initialOrderDetails, 
  initialShipments, 
  initialTransactions, 
  initialQCList,
  QualityControlCheck
} from './dummyData';
import { ShoppingCart, Tag, CheckSquare, ShieldCheck, Mail, MapPin, User as UserIcon } from 'lucide-react';

export const App: React.FC = () => {
  // Navigation & Sessions
  const [step, setStep] = useState<'splash' | 'login' | 'app'>('splash');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Database States
  const [tobaccoList, setTobaccoList] = useState<Tembakau[]>(initialTobacco);
  const [orders, setOrders] = useState<Pesanan[]>(initialOrders);
  const [orderDetails, setOrderDetails] = useState<DetailPesanan[]>(initialOrderDetails);
  const [shipments, setShipments] = useState<Pengiriman[]>(initialShipments);
  const [transactions, setTransactions] = useState<Transaksi[]>(initialTransactions);
  const [qcList, setQcList] = useState<QualityControlCheck[]>(initialQCList);

  // Deep inspection state
  const [selectedProduct, setSelectedProduct] = useState<Tembakau | null>(null);

  // Logout Handler
  const handleLogout = () => {
    setCurrentUser(null);
    setStep('login');
    setActiveTab('dashboard');
    setSelectedProduct(null);
  };

  // Demo perspective switcher handler
  const handlePerspectiveSwitch = (newRole: Role) => {
    // Find first mock user of that role
    const matchingUser = initialUsers.find(u => u.role === newRole);
    if (matchingUser) {
      setCurrentUser(matchingUser);
      // Reset deep views when switching roles
      setSelectedProduct(null);
    }
  };

  // CRUD Tobacco handlers
  const handleAddTobacco = (item: Tembakau) => {
    setTobaccoList([item, ...tobaccoList]);
    
    // Add corresponding empty QC entry
    const newQC: QualityControlCheck = {
      id_qc: 'QC-' + Math.floor(Math.random() * 900 + 100),
      id_tembakau: item.id_tembakau,
      pemeriksa: 'Belum Diperiksa',
      tanggal_qc: '-',
      kadar_air_uji: item.kadar_air,
      grade_uji: item.grade,
      status_qc: 'Belum Diperiksa',
      catatan: 'Menunggu pemeriksaan fisik di gudang.'
    };
    setQcList([newQC, ...qcList]);
  };

  const handleEditTobacco = (updatedItem: Tembakau) => {
    setTobaccoList(tobaccoList.map(t => t.id_tembakau === updatedItem.id_tembakau ? { ...t, ...updatedItem } : t));
  };

  const handleDeleteTobacco = (id: string) => {
    setTobaccoList(tobaccoList.filter(t => t.id_tembakau !== id));
  };

  // Purchase handler (Pengepul or Industri buys tobacco)
  const handleBuyTobacco = (item: Tembakau, qty: number) => {
    if (!currentUser) return;

    const subtotal = item.harga_perkg * qty;
    const orderId = 'P-' + Math.floor(Math.random() * 900 + 100);
    const shipId = 'SH-' + Math.floor(Math.random() * 900 + 100);
    const txId = 'TX-' + Math.floor(Math.random() * 900 + 100);

    // 1. Create Order
    const newOrder: Pesanan = {
      id_pesanan: orderId,
      id_pembeli: currentUser.id_user,
      pembeli_nama: currentUser.nama.replace(' (Pengepul Madura)', '').replace(' (Central Warehouse)', ''),
      tanggal: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'Pesanan Dibuat',
      total_harga: subtotal
    };

    // 2. Create Order Detail
    const newDetail: DetailPesanan = {
      id_detail: 'DP-' + Math.floor(Math.random() * 900 + 100),
      id_pesanan: orderId,
      id_tembakau: item.id_tembakau,
      jenis_tembakau: item.jenis_tembakau,
      grade: item.grade,
      harga_perkg: item.harga_perkg,
      jumlah: qty,
      subtotal
    };

    // 3. Create Shipment
    const newShipment: Pengiriman = {
      id_pengiriman: shipId,
      id_pesanan: orderId,
      kurir: 'Trans Madura Cargo (Truk B ' + Math.floor(Math.random() * 9000 + 1000) + ' WDA)',
      lokasi_terkini: item.daerah_asal + ' Gathering Point',
      estimasi_tiba: '2 Hari Lagi',
      status_pengiriman: 'Pesanan Dibuat'
    };

    // 4. Create Transaction / Payment
    const newTransaction: Transaksi = {
      id_transaksi: txId,
      id_pesanan: orderId,
      metode_bayar: 'LeafPay Escrow',
      tanggal_bayar: new Date().toISOString().replace('T', ' ').slice(0, 16),
      total_pay: subtotal
    };

    // Update states
    setOrders([newOrder, ...orders]);
    setOrderDetails([newDetail, ...orderDetails]);
    setShipments([newShipment, ...shipments]);
    setTransactions([newTransaction, ...transactions]);

    // Reduce stock from original tobacco listing
    setTobaccoList(tobaccoList.map(t => {
      if (t.id_tembakau === item.id_tembakau) {
        return { ...t, stok: Math.max(0, t.stok - qty) };
      }
      return t;
    }));

    alert(`Sukses! Pembelian ${qty} Kg tembakau ${item.jenis_tembakau} seharga ${formatRupiah(subtotal)} berhasil diproses. Silakan lacak pengiriman di tab 'Tracking Pengiriman'.`);
    setSelectedProduct(null);
    setActiveTab('pengiriman');
  };

  // QC Verification Handler
  const handleUpdateQC = (
    id_tembakau: string, 
    status: 'Lulus QC' | 'Revisi Data' | 'Tolak Produk', 
    testedKadar: number, 
    testedGrade: string, 
    notes: string
  ) => {
    // Update QC item in list
    setQcList(qcList.map(q => {
      if (q.id_tembakau === id_tembakau) {
        return {
          ...q,
          pemeriksa: currentUser?.nama || 'Petugas Gudang',
          tanggal_qc: new Date().toISOString().split('T')[0],
          kadar_air_uji: testedKadar,
          grade_uji: testedGrade,
          status_qc: status,
          catatan: notes
        };
      }
      return q;
    }));

    // Update original tobacco specifications based on lab results
    setTobaccoList(tobaccoList.map(t => {
      if (t.id_tembakau === id_tembakau) {
        return {
          ...t,
          kadar_air: testedKadar,
          grade: testedGrade
        };
      }
      return t;
    }));
  };

  // Shipment Timeline Status Update
  const handleUpdateShipmentStatus = (id_pengiriman: string, updates: Partial<Pengiriman>) => {
    setShipments(shipments.map(s => {
      if (s.id_pengiriman === id_pengiriman) {
        const merged = { ...s, ...updates };
        
        // Also sync order status
        if (updates.status_pengiriman) {
          setOrders(orders.map(o => {
            if (o.id_pesanan === s.id_pesanan) {
              return { ...o, status: updates.status_pengiriman as any };
            }
            return o;
          }));
        }
        
        return merged;
      }
      return s;
    }));
  };

  // Render tab content inside App Shell
  const renderTabContent = () => {
    if (!currentUser) return null;

    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            currentUser={currentUser}
            tobaccoList={tobaccoList}
            orders={orders}
            shipments={shipments}
            setActiveTab={setActiveTab}
          />
        );
      case 'tembakau':
        if (selectedProduct) {
          return (
            <ProductDetail
              product={selectedProduct}
              onBack={() => setSelectedProduct(null)}
              onBuy={handleBuyTobacco}
            />
          );
        }
        return (
          <TobaccoList
            currentUser={currentUser}
            tobaccoList={tobaccoList}
            onAddTobacco={handleAddTobacco}
            onEditTobacco={handleEditTobacco}
            onDeleteTobacco={handleDeleteTobacco}
            onSelectProduct={setSelectedProduct}
            onBuyTobacco={handleBuyTobacco}
          />
        );
      case 'Input Panen':
        return (
          <HarvestInput
            currentUser={currentUser}
            onSave={handleAddTobacco}
            setActiveTab={setActiveTab}
          />
        );
      case 'Quality Control':
        return (
          <QualityControl
            currentUser={currentUser}
            tobaccoList={tobaccoList}
            qcList={qcList}
            onUpdateQC={handleUpdateQC}
          />
        );
      case 'pesanan':
        // Custom simple Orders list view
        return (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-800 font-display">Riwayat Transaksi & Pesanan</h3>
              <p className="text-xs text-slate-400 mt-1">Daftar transaksi pembelian dan penjualan tembakau Madura Anda.</p>
            </div>
            
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                      <th className="px-6 py-4">ID Pesanan</th>
                      <th className="px-6 py-4">Pembeli</th>
                      <th className="px-6 py-4">Tanggal Order</th>
                      <th className="px-6 py-4 text-right">Nilai Kontrak</th>
                      <th className="px-6 py-4 text-center">Status Supply</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                    {orders.map((ord) => (
                      <tr key={ord.id_pesanan} className="hover:bg-slate-50/40 transition">
                        <td className="px-6 py-4 font-bold text-slate-800">{ord.id_pesanan}</td>
                        <td className="px-6 py-4 font-semibold text-slate-700">{ord.pembeli_nama || 'Industri'}</td>
                        <td className="px-6 py-4 text-slate-500">{ord.tanggal}</td>
                        <td className="px-6 py-4 text-right font-bold text-emerald-700">{formatRupiah(ord.total_harga)}</td>
                        <td className="px-6 py-4 text-center">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full border text-[9px] font-bold ${
                            ord.status === 'Selesai' 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                              : ord.status === 'Dalam Pengiriman'
                              ? 'bg-blue-50 text-blue-700 border-blue-100'
                              : 'bg-amber-50 text-amber-700 border-amber-100'
                          }`}>
                            {ord.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      case 'pengiriman':
        return (
          <TrackingView
            currentUser={currentUser}
            shipments={shipments}
            orders={orders}
            onUpdateStatus={handleUpdateShipmentStatus}
          />
        );
      case 'laporan':
        return (
          <ReportsView
            tobaccoList={tobaccoList}
            orders={orders}
            transactions={transactions}
          />
        );
      case 'profil':
        // Custom simple Profile details view
        return (
          <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-400 text-white flex items-center justify-center font-display font-extrabold text-2xl shadow-lg shadow-emerald-900/10">
                {currentUser.nama.charAt(0)}
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-800 font-display">{currentUser.nama}</h4>
                <span className="inline-block mt-1 text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase tracking-wider">
                  Aktor: {currentUser.role}
                </span>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <Mail size={16} className="text-slate-400" />
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Email Terdaftar</p>
                  <p className="font-bold text-slate-700 mt-0.5">{currentUser.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <MapPin size={16} className="text-slate-400" />
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Wilayah / Alamat Domisili</p>
                  <p className="font-bold text-slate-700 mt-0.5">{currentUser.alamat}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <UserIcon size={16} className="text-slate-400" />
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Nomor Kontak WhatsApp</p>
                  <p className="font-bold text-slate-700 mt-0.5">{currentUser.no_hp}</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-[11px] text-slate-600 leading-normal flex items-start gap-2.5">
              <ShieldCheck size={16} className="text-emerald-700 shrink-0 mt-0.5" />
              <p>
                Profil Anda tersinkronisasi langsung dengan sistem validasi tani Dinas Perkebunan Pamekasan. Hubungi helpdesk jika ingin mengajukan verifikasi data.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Rendering screen routing
  if (step === 'splash') {
    return <SplashScreen onStart={() => setStep('login')} />;
  }

  if (step === 'login') {
    return (
      <LoginPage
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setStep('app');
        }}
      />
    );
  }

  return (
    <div className="h-screen w-screen flex bg-slate-50 overflow-hidden font-sans">
      
      {/* 1. Left Navigation Sidebar */}
      {currentUser && (
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setSelectedProduct(null);
          }}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      )}

      {/* 2. Main Work Panel */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {currentUser && (
          <Header
            title={selectedProduct && activeTab === 'tembakau' ? 'Detail Tembakau' : activeTab}
            currentUser={currentUser}
            onRoleSwitch={handlePerspectiveSwitch}
          />
        )}
        
        {/* Scrollable body workspace */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 animate-in fade-in duration-300">
          <div className="max-w-7xl mx-auto">
            {renderTabContent()}
          </div>
        </main>
      </div>

    </div>
  );
};

export default App;
