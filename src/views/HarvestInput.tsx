import React, { useState, useEffect } from 'react';
import { Leaf, Calendar, Weight, Droplet, Star, DollarSign, Image, Save, HelpCircle, ShieldAlert } from 'lucide-react';
import { User, Tembakau, Role, formatRupiah } from '../types';
import { initialReferensiHarga } from '../dummyData';

interface HarvestInputProps {
  currentUser: User;
  onSave: (newItem: Tembakau) => void;
  setActiveTab: (tab: string) => void;
}

export const HarvestInput: React.FC<HarvestInputProps> = ({ currentUser, onSave, setActiveTab }) => {
  const [jenis, setJenis] = useState('Virginia');
  const [tanggal, setTanggal] = useState(new Date().toISOString().split('T')[0]);
  const [berat, setBerat] = useState(500);
  const [kadar, setKadar] = useState(13);
  const [grade, setGrade] = useState('Grade B');
  const [harga, setHarga] = useState(32000);
  const [foto, setFoto] = useState('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=600');
  const [deskripsi, setDeskripsi] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Find Government reference price based on choices
  const [refPrice, setRefPrice] = useState(34000);

  useEffect(() => {
    const foundRef = initialReferensiHarga.find(
      (ref) => ref.jenis_tembakau === jenis && ref.grade === grade
    );
    if (foundRef) {
      setRefPrice(foundRef.harga_acuan);
      // Auto-set suggested price if it is clean
      setHarga(foundRef.harga_acuan - 2000); // default slightly below acuan
    }
  }, [jenis, grade]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newHarvest: Tembakau = {
      id_tembakau: 'T-' + Math.floor(Math.random() * 900 + 100),
      id_petani: currentUser.id_user,
      petani_nama: currentUser.nama.replace(' (Petani Sumenep)', '').replace(' (Petani Pamekasan)', ''),
      jenis_tembakau: jenis,
      daerah_asal: currentUser.alamat.includes('Sumenep') ? 'Sumenep' : 'Pamekasan',
      kadar_air: Number(kadar),
      grade,
      stok: Number(berat),
      harga_perkg: Number(harga),
      foto,
      deskripsi: deskripsi || `Hasil panen tembakau ${jenis} berkualitas dari kebun ${currentUser.nama}. Dituai pada tanggal ${tanggal} dengan metode pengeringan tradisional.`
    };

    onSave(newHarvest);
    setSuccessMsg('Sukses! Hasil panen berhasil dicatat dan masuk ke daftar stok.');
    
    setTimeout(() => {
      setSuccessMsg('');
      setActiveTab('tembakau');
    }, 2000);
  };

  // Quick preset crop images
  const presetPhotos = [
    { label: 'Kebun Tembakau', url: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=600' },
    { label: 'Daun Kering Rajang', url: 'https://images.unsplash.com/photo-1527335448663-17abf5016f46?auto=format&fit=crop&q=80&w=600' },
    { label: 'Daun Emas Pilihan', url: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&q=80&w=600' }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header Info */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-800 font-display">Pencatatan Panen Baru</h3>
        <p className="text-xs text-slate-400 mt-1">Masukkan data hasil panen tembakau kering Anda ke dalam platform LeafFlow untuk proses penjaminan mutu dan penjualan.</p>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-semibold border border-emerald-100 flex items-center gap-2 animate-bounce">
          <Save size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Main Form Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. Jenis Tembakau */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Jenis Tembakau</label>
              <div className="relative">
                <Leaf className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <select
                  value={jenis}
                  onChange={(e) => setJenis(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
                >
                  <option value="Virginia">Virginia</option>
                  <option value="Na Oogst">Na Oogst</option>
                  <option value="Rajangan">Rajangan</option>
                </select>
              </div>
            </div>

            {/* 2. Tanggal Panen */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Tanggal Selesai Panen</label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="date"
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            {/* 3. Berat Panen (Stok) */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Berat Panen Kering (Kg)</label>
              <div className="relative">
                <Weight className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="number"
                  value={berat}
                  onChange={(e) => setBerat(Number(e.target.value))}
                  min={10}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            {/* 4. Kadar Air */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Kadar Air Uji Mandiri (%)</label>
              <div className="relative">
                <Droplet className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="number"
                  value={kadar}
                  onChange={(e) => setKadar(Number(e.target.value))}
                  min={5}
                  max={25}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block">Rekomendasi kadar air standar industri: &le; 13%</span>
            </div>

            {/* 5. Grade Awal */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Estimasi Grade Kualitas</label>
              <div className="relative">
                <Star className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
                >
                  <option value="Grade A">Grade A (Sangat Baik / Emas)</option>
                  <option value="Grade B">Grade B (Sedang / Jingga)</option>
                  <option value="Grade C">Grade C (Standar / Cokelat)</option>
                </select>
              </div>
            </div>

            {/* 6. Harga Penawaran */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Harga Per Kg (Rupiah)</label>
              <div className="relative">
                <DollarSign className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="number"
                  value={harga}
                  onChange={(e) => setHarga(Number(e.target.value))}
                  min={1000}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs font-semibold text-slate-700 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
            </div>

          </div>

          {/* Reference Price Advice Banner */}
          <div className="bg-emerald-50 border border-emerald-100 p-4.5 rounded-2xl flex items-start gap-3">
            <ShieldAlert className="text-emerald-700 shrink-0 mt-0.5" size={16} />
            <div className="text-xs">
              <p className="font-bold text-slate-800">
                Informasi Harga Acuan Resmi (Dinas Perkebunan)
              </p>
              <p className="text-slate-500 mt-1 leading-normal">
                Harga acuan pasar saat ini untuk tembakau <span className="font-bold text-emerald-700">{jenis}</span> dengan kualitas <span className="font-bold text-emerald-700">{grade}</span> adalah <span className="font-bold text-slate-800">{formatRupiah(refPrice)}/Kg</span>.
              </p>
              <div className="mt-2.5 flex items-center gap-1.5">
                {harga > refPrice ? (
                  <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 font-bold text-[9px]">
                    Di atas Harga Acuan (Mungkin sulit terjual)
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 font-bold text-[9px]">
                    Sesuai Standar Acuan (Disarankan)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Photo upload input */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-slate-500 uppercase">Foto Hasil Panen</label>
            <div className="relative">
              <Image className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
              <input
                type="text"
                value={foto}
                onChange={(e) => setFoto(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                required
              />
            </div>
            
            {/* Quick Photo presets */}
            <div className="flex gap-2.5">
              {presetPhotos.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFoto(preset.url)}
                  className={`px-3 py-1.5 rounded-lg border text-[10px] font-semibold transition cursor-pointer ${
                    foto === preset.url 
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700' 
                      : 'border-slate-200 hover:bg-slate-50 text-slate-500'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Catatan / Deskripsi Tambahan</label>
            <textarea
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              placeholder="Masukkan informasi tambahan seperti aroma, jenis pupuk, atau detail panen..."
              rows={3}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs text-slate-700 focus:outline-none focus:border-emerald-500 resize-none"
            ></textarea>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-lg shadow-emerald-950/10 hover:-translate-y-0.5 active:scale-98 transition duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            <Save size={16} />
            <span>Simpan dan Publikasikan Panen</span>
          </button>

        </form>
      </div>

    </div>
  );
};
