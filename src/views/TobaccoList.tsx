import React, { useState } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, Eye, ShoppingCart, RefreshCw, X } from 'lucide-react';
import { Tembakau, Role, formatRupiah } from '../types';

interface TobaccoListProps {
  currentUser: { id_user: string; nama: string; role: Role; email: string };
  tobaccoList: Tembakau[];
  onAddTobacco: (item: Tembakau) => void;
  onEditTobacco: (item: Tembakau) => void;
  onDeleteTobacco: (id: string) => void;
  onSelectProduct: (item: Tembakau) => void;
  onBuyTobacco: (item: Tembakau, qty: number) => void;
}

export const TobaccoList: React.FC<TobaccoListProps> = ({
  currentUser,
  tobaccoList,
  onAddTobacco,
  onEditTobacco,
  onDeleteTobacco,
  onSelectProduct,
  onBuyTobacco
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState('Semua');
  const [gradeFilter, setGradeFilter] = useState('Semua');
  
  // Add/Edit Modals State
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [selectedId, setSelectedId] = useState('');
  
  // Form fields
  const [jenis, setJenis] = useState('Virginia');
  const [asal, setAsal] = useState('Pamekasan');
  const [kadar, setKadar] = useState(12);
  const [grade, setGrade] = useState('Grade A');
  const [harga, setHarga] = useState(38000);
  const [stok, setStok] = useState(1000);
  const [foto, setFoto] = useState('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=600');
  const [deskripsi, setDeskripsi] = useState('');

  // Transaction buy modal
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [buyTarget, setBuyTarget] = useState<Tembakau | null>(null);
  const [buyQty, setBuyQty] = useState(100);

  // Search & Filter Logic
  const filteredList = tobaccoList.filter((item) => {
    const matchesSearch = item.jenis_tembakau.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.daerah_asal.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (item.petani_nama && item.petani_nama.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesRegion = regionFilter === 'Semua' || item.daerah_asal === regionFilter;
    const matchesGrade = gradeFilter === 'Semua' || item.grade === gradeFilter;
    return matchesSearch && matchesRegion && matchesGrade;
  });

  const openAddModal = () => {
    setModalMode('add');
    setJenis('Virginia');
    setAsal('Pamekasan');
    setKadar(12);
    setGrade('Grade A');
    setHarga(38000);
    setStok(1000);
    setFoto('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=600');
    setDeskripsi('Tembakau hasil panen segar berkualitas premium, dirajang halus secara manual dan dikeringkan di bawah sinar matahari alami.');
    setShowModal(true);
  };

  const openEditModal = (item: Tembakau) => {
    setModalMode('edit');
    setSelectedId(item.id_tembakau);
    setJenis(item.jenis_tembakau);
    setAsal(item.daerah_asal);
    setKadar(item.kadar_air);
    setGrade(item.grade);
    setHarga(item.harga_perkg);
    setStok(item.stok);
    setFoto(item.foto);
    setDeskripsi(item.deskripsi || '');
    setShowModal(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === 'add') {
      const newItem: Tembakau = {
        id_tembakau: 'T-' + Math.floor(Math.random() * 900 + 100),
        id_petani: currentUser.id_user,
        petani_nama: currentUser.nama.replace(' (Petani Sumenep)', '').replace(' (Petani Pamekasan)', ''),
        jenis_tembakau: jenis,
        daerah_asal: asal,
        kadar_air: Number(kadar),
        grade,
        stok: Number(stok),
        harga_perkg: Number(harga),
        foto,
        deskripsi
      };
      onAddTobacco(newItem);
    } else {
      const updatedItem: Tembakau = {
        id_tembakau: selectedId,
        id_petani: currentUser.id_user,
        jenis_tembakau: jenis,
        daerah_asal: asal,
        kadar_air: Number(kadar),
        grade,
        stok: Number(stok),
        harga_perkg: Number(harga),
        foto,
        deskripsi
      };
      onEditTobacco(updatedItem);
    }
    setShowModal(false);
  };

  const handleBuySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (buyTarget) {
      onBuyTobacco(buyTarget, buyQty);
      setShowBuyModal(false);
      setBuyTarget(null);
    }
  };

  const openBuyModal = (item: Tembakau) => {
    setBuyTarget(item);
    setBuyQty(Math.min(200, item.stok)); // default initial value
    setShowBuyModal(true);
  };

  return (
    <div className="space-y-6">
      
      {/* Search & Actions Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
          <input
            type="text"
            placeholder="Cari jenis tembakau, daerah, atau petani..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Filters & Add Button */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Region filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600">
            <Filter size={12} />
            <span>Daerah:</span>
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer text-slate-800"
            >
              <option value="Semua">Semua</option>
              <option value="Pamekasan">Pamekasan</option>
              <option value="Sumenep">Sumenep</option>
              <option value="Sampang">Sampang</option>
              <option value="Bangkalan">Bangkalan</option>
            </select>
          </div>

          {/* Grade filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600">
            <Filter size={12} />
            <span>Grade:</span>
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer text-slate-800"
            >
              <option value="Semua">Semua</option>
              <option value="Grade A">Grade A</option>
              <option value="Grade B">Grade B</option>
              <option value="Grade C">Grade C</option>
            </select>
          </div>

          {/* Create Button (only visible for Petani, Pengepul, Admin) */}
          {(currentUser.role === 'Petani' || currentUser.role === 'Pengepul' || currentUser.role === 'Admin') && (
            <button
              onClick={openAddModal}
              className="flex items-center gap-1.5 px-4.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-lg shadow-emerald-900/10 active:scale-95 transition duration-200 cursor-pointer"
            >
              <Plus size={14} />
              <span>Tambah Tembakau</span>
            </button>
          )}

        </div>
      </div>

      {/* Main Table Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Foto & Varietas</th>
                <th className="px-6 py-4">Asal & Produsen</th>
                <th className="px-6 py-4 text-center">Kadar Air</th>
                <th className="px-6 py-4 text-center">Grade</th>
                <th className="px-6 py-4 text-right">Harga per Kg</th>
                <th className="px-6 py-4 text-right">Stok Tersedia</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-slate-400 font-semibold">
                    Tidak ditemukan data tembakau yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filteredList.map((item) => (
                  <tr key={item.id_tembakau} className="hover:bg-slate-50/40 transition duration-150">
                    
                    {/* Foto & Varietas */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={item.foto} 
                          alt={item.jenis_tembakau} 
                          className="h-12 w-12 rounded-lg object-cover border border-slate-200 shadow-sm"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{item.jenis_tembakau}</p>
                          <span className="text-[10px] text-slate-400 font-semibold uppercase">{item.id_tembakau}</span>
                        </div>
                      </div>
                    </td>

                    {/* Asal & Produsen */}
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-slate-800">Kab. {item.daerah_asal}</p>
                        <p className="text-[10px] text-slate-400 font-medium">Oleh: {item.petani_nama || 'Petani Binaan'}</p>
                      </div>
                    </td>

                    {/* Kadar Air */}
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-block font-semibold px-2 py-0.5 rounded ${
                        item.kadar_air <= 13 
                          ? 'bg-emerald-50 text-emerald-700' 
                          : item.kadar_air <= 15 
                          ? 'bg-amber-50 text-amber-700' 
                          : 'bg-red-50 text-red-700'
                      }`}>
                        {item.kadar_air}%
                      </span>
                    </td>

                    {/* Grade */}
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-block font-bold px-2.5 py-0.5 rounded-full border text-[10px] ${
                        item.grade === 'Grade A' 
                          ? 'bg-emerald-950 text-emerald-400 border-emerald-800/40' 
                          : item.grade === 'Grade B' 
                          ? 'bg-amber-950 text-amber-400 border-amber-800/40' 
                          : 'bg-slate-900 text-slate-400 border-slate-800/40'
                      }`}>
                        {item.grade}
                      </span>
                    </td>

                    {/* Harga */}
                    <td className="px-6 py-4 text-right font-bold text-slate-900">
                      {formatRupiah(item.harga_perkg)}
                    </td>

                    {/* Stok */}
                    <td className="px-6 py-4 text-right">
                      <div>
                        <p className="font-bold text-slate-800">{item.stok.toLocaleString('id-ID')} Kg</p>
                        <p className="text-[9px] text-slate-400">{(item.stok/1000).toFixed(1)} Ton</p>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {/* Always view detail */}
                        <button
                          onClick={() => onSelectProduct(item)}
                          className="p-1.5 bg-slate-50 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition"
                          title="Lihat Detail"
                        >
                          <Eye size={14} />
                        </button>

                        {/* Edit / Delete: Only if owned or Admin */}
                        {(item.id_petani === currentUser.id_user || currentUser.role === 'Admin') && (
                          <>
                            <button
                              onClick={() => openEditModal(item)}
                              className="p-1.5 bg-slate-50 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition"
                              title="Edit Data"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm('Hapus listing tembakau ini?')) {
                                  onDeleteTobacco(item.id_tembakau);
                                }
                              }}
                              className="p-1.5 bg-slate-50 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Hapus Data"
                            >
                              <Trash2 size={14} />
                            </button>
                          </>
                        )}

                        {/* Buy Button: Only if Pengepul or Industri AND is not owned */}
                        {item.id_petani !== currentUser.id_user && 
                         (currentUser.role === 'Pengepul' || currentUser.role === 'Industri') && (
                          <button
                            onClick={() => openBuyModal(item)}
                            className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-lg transition flex items-center gap-1 font-semibold text-[10px]"
                            title="Beli Sekarang"
                          >
                            <ShoppingCart size={12} />
                            <span>Beli</span>
                          </button>
                        )}
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 1. Tambah/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h4 className="font-display font-bold text-slate-800 text-sm">
                {modalMode === 'add' ? 'Tambah Data Hasil Panen Tembakau' : 'Sunting Data Tembakau'}
              </h4>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleFormSubmit}>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Jenis Tembakau</label>
                  <select
                    value={jenis}
                    onChange={(e) => setJenis(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Virginia">Virginia</option>
                    <option value="Na Oogst">Na Oogst</option>
                    <option value="Rajangan">Rajangan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Daerah Asal</label>
                  <select
                    value={asal}
                    onChange={(e) => setAsal(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Pamekasan">Pamekasan</option>
                    <option value="Sumenep">Sumenep</option>
                    <option value="Sampang">Sampang</option>
                    <option value="Bangkalan">Bangkalan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Kadar Air (%)</label>
                  <input
                    type="number"
                    value={kadar}
                    onChange={(e) => setKadar(Number(e.target.value))}
                    min={5}
                    max={30}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Grade</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Grade A">Grade A</option>
                    <option value="Grade B">Grade B</option>
                    <option value="Grade C">Grade C</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Harga per Kg (Rp)</label>
                  <input
                    type="number"
                    value={harga}
                    onChange={(e) => setHarga(Number(e.target.value))}
                    min={1000}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Stok (Kg)</label>
                  <input
                    type="number"
                    value={stok}
                    onChange={(e) => setStok(Number(e.target.value))}
                    min={10}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Link Foto Produk (URL)</label>
                  <input
                    type="text"
                    value={foto}
                    onChange={(e) => setFoto(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Deskripsi Produk</label>
                  <textarea
                    value={deskripsi}
                    onChange={(e) => setDeskripsi(e.target.value)}
                    rows={3}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500 resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md cursor-pointer"
                >
                  Simpan Data
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* 2. Buy Modal */}
      {showBuyModal && buyTarget && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden">
            
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <h4 className="font-display font-bold text-slate-800 text-sm">Form Transaksi Pembelian</h4>
              <button onClick={() => setShowBuyModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleBuySubmit} className="p-6 space-y-4">
              <div className="flex gap-3 items-center bg-emerald-50/50 border border-emerald-100 p-3.5 rounded-xl">
                <img src={buyTarget.foto} alt="" className="h-12 w-12 object-cover rounded-lg" />
                <div>
                  <h5 className="font-bold text-slate-900">{buyTarget.jenis_tembakau} - {buyTarget.grade}</h5>
                  <p className="text-[10px] text-slate-400">Asal: Kab. {buyTarget.daerah_asal} | Stok: {buyTarget.stok} Kg</p>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Jumlah Pembelian (Kg)</label>
                <input
                  type="number"
                  value={buyQty}
                  onChange={(e) => setBuyQty(Math.min(buyTarget.stok, Number(e.target.value)))}
                  min={1}
                  max={buyTarget.stok}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div className="border-t border-slate-100 pt-4 flex flex-col gap-2">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Harga per Kg</span>
                  <span>{formatRupiah(buyTarget.harga_perkg)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-800">
                  <span>Total Pembayaran</span>
                  <span className="text-emerald-700">{formatRupiah(buyTarget.harga_perkg * buyQty)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-lg shadow-emerald-900/10 active:scale-98 transition cursor-pointer"
              >
                Konfirmasi Pembelian
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
