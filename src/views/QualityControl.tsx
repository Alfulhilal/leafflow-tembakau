import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  Droplet, 
  Star, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Clock, 
  FileSpreadsheet,
  RefreshCw
} from 'lucide-react';
import { Tembakau, Role, formatRupiah } from '../types';
import { QualityControlCheck } from '../dummyData';

interface QualityControlProps {
  currentUser: { nama: string; role: Role; email: string };
  tobaccoList: Tembakau[];
  qcList: QualityControlCheck[];
  onUpdateQC: (id_tembakau: string, status: 'Lulus QC' | 'Revisi Data' | 'Tolak Produk', testedKadar: number, testedGrade: string, notes: string) => void;
}

export const QualityControl: React.FC<QualityControlProps> = ({
  currentUser,
  tobaccoList,
  qcList,
  onUpdateQC
}) => {
  const [selectedTobaccoId, setSelectedTobaccoId] = useState(tobaccoList[0]?.id_tembakau || '');
  const [testKadar, setTestKadar] = useState(13);
  const [testGrade, setTestGrade] = useState('Grade A');
  const [catatan, setCatatan] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Find selected tobacco and its QC entry
  const selectedTobacco = tobaccoList.find(t => t.id_tembakau === selectedTobaccoId) || tobaccoList[0];
  const selectedQC = qcList.find(q => q.id_tembakau === selectedTobaccoId);

  // Sync state when selection changes
  React.useEffect(() => {
    if (selectedTobacco) {
      setTestKadar(selectedTobacco.kadar_air);
      setTestGrade(selectedTobacco.grade);
      setCatatan(selectedQC?.catatan || '');
    }
  }, [selectedTobaccoId, selectedTobacco, selectedQC]);

  const handleQCAction = (status: 'Lulus QC' | 'Revisi Data' | 'Tolak Produk') => {
    if (!selectedTobacco) return;
    
    onUpdateQC(selectedTobacco.id_tembakau, status, testKadar, testGrade, catatan);
    setSuccessMsg(`Status QC Berhasil diperbarui menjadi: ${status}!`);
    setTimeout(() => {
      setSuccessMsg('');
    }, 2000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Lulus QC':
        return <CheckCircle size={14} className="text-emerald-500" />;
      case 'Revisi Data':
        return <AlertTriangle size={14} className="text-amber-500" />;
      case 'Tolak Produk':
        return <XCircle size={14} className="text-red-500" />;
      default:
        return <Clock size={14} className="text-slate-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Lulus QC':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Revisi Data':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Tolak Produk':
        return 'bg-red-50 text-red-700 border-red-100';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Introduction */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-800 font-display">Pemeriksaan & Jaminan Kualitas (QC)</h3>
        <p className="text-xs text-slate-400 mt-1">Lakukan sertifikasi kelayakan tembakau yang dipasok petani. Cek kadar air dan berikan stamp kelulusan agar tembakau dapat dipesan oleh pabrik rokok.</p>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-semibold border border-emerald-100 flex items-center gap-2 animate-pulse">
          <CheckCircle size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Batch List */}
        <div className="lg:col-span-5 space-y-4">
          <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">
            Daftar Batch Masuk
          </span>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {tobaccoList.map((tob) => {
              const matchedQC = qcList.find(q => q.id_tembakau === tob.id_tembakau);
              const isSelected = tob.id_tembakau === selectedTobaccoId;
              const qcStatus = matchedQC?.status_qc || 'Belum Diperiksa';
              
              return (
                <button
                  key={tob.id_tembakau}
                  onClick={() => setSelectedTobaccoId(tob.id_tembakau)}
                  className={`w-full text-left p-4.5 border rounded-2xl transition duration-200 cursor-pointer flex items-center justify-between group ${
                    isSelected 
                      ? 'border-teal-500 bg-teal-50/10 shadow-md' 
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex gap-3 items-center min-w-0 flex-1">
                    <img src={tob.foto} alt="" className="h-10 w-10 rounded-lg object-cover border border-slate-200 shrink-0" />
                    <div className="min-w-0 flex-1 pr-2">
                      <p className="text-xs font-bold text-slate-800 truncate">{tob.jenis_tembakau} - {tob.id_tembakau}</p>
                      <span className="text-[10px] text-slate-400 font-medium">Asal: Kab. {tob.daerah_asal}</span>
                    </div>
                  </div>

                  <div className={`flex items-center gap-1.5 px-2 py-0.8 rounded-lg border text-[9px] font-bold shrink-0 ${getStatusBadge(qcStatus)}`}>
                    {getStatusIcon(qcStatus)}
                    <span>{qcStatus}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: QC Inspector Workbench */}
        <div className="lg:col-span-7">
          {selectedTobacco ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
              
              {/* Product Card Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-5 border-b border-slate-100">
                <div className="flex gap-4 items-center">
                  <img src={selectedTobacco.foto} alt="" className="h-16 w-16 object-cover rounded-xl border border-slate-100 shadow-sm" />
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase">Uji Kualitas Batch {selectedTobacco.id_tembakau}</span>
                    <h4 className="text-lg font-bold text-slate-800 font-display mt-0.5">{selectedTobacco.jenis_tembakau} Super</h4>
                    <p className="text-xs text-slate-500 font-medium">Oleh Petani: {selectedTobacco.petani_nama || 'Pak Slamet'}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[10px] text-slate-400">Harga Jual Petani</p>
                  <p className="text-sm font-bold text-emerald-700">{formatRupiah(selectedTobacco.harga_perkg)}/Kg</p>
                </div>
              </div>

              {/* Moisture & Grade Input Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-2xl border border-slate-100">
                
                {/* 1. Tested Moisture */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 flex items-center gap-1">
                    <Droplet size={12} className="text-blue-500" />
                    <span>Hasil Ukur Kadar Air (%)</span>
                  </label>
                  <input
                    type="number"
                    value={testKadar}
                    onChange={(e) => setTestKadar(Number(e.target.value))}
                    min={5}
                    max={25}
                    className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-bold text-slate-800 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                  />
                  <span className="text-[9px] text-slate-400 mt-1 block">
                    Kadar air deklarasi petani: <span className="font-bold text-slate-600">{selectedTobacco.kadar_air}%</span>
                  </span>
                </div>

                {/* 2. Tested Grade */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 flex items-center gap-1">
                    <Star size={12} className="text-amber-500" />
                    <span>Validasi Tingkat Grade</span>
                  </label>
                  <select
                    value={testGrade}
                    onChange={(e) => setTestGrade(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-bold text-slate-800 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="Grade A">Grade A (Super Keemasan)</option>
                    <option value="Grade B">Grade B (Sedang Oranye)</option>
                    <option value="Grade C">Grade C (Standar Cokelat)</option>
                  </select>
                  <span className="text-[9px] text-slate-400 mt-1 block">
                    Grade deklarasi petani: <span className="font-bold text-slate-600">{selectedTobacco.grade}</span>
                  </span>
                </div>

              </div>

              {/* Inspector note */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Catatan Pemeriksaan Laboratorium</label>
                <textarea
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder="Contoh: Tekstur daun merata, aroma wangi gurih alami, layak dipasarkan..."
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs text-slate-700 focus:outline-none focus:border-teal-500 resize-none"
                ></textarea>
              </div>

              {/* Stamp Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3.5">
                
                {/* Stamp: Approved */}
                <button
                  type="button"
                  onClick={() => handleQCAction('Lulus QC')}
                  className="flex-1 min-w-32 flex items-center justify-center gap-1.5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-lg shadow-emerald-950/10 active:scale-95 transition cursor-pointer"
                >
                  <CheckCircle size={14} />
                  <span>Setujui (Lulus QC)</span>
                </button>

                {/* Stamp: Revision */}
                <button
                  type="button"
                  onClick={() => handleQCAction('Revisi Data')}
                  className="flex-1 min-w-32 flex items-center justify-center gap-1.5 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-semibold shadow-lg shadow-amber-950/10 active:scale-95 transition cursor-pointer"
                >
                  <AlertTriangle size={14} />
                  <span>Minta Jemur Ulang</span>
                </button>

                {/* Stamp: Rejected */}
                <button
                  type="button"
                  onClick={() => handleQCAction('Tolak Produk')}
                  className="flex-1 min-w-32 flex items-center justify-center gap-1.5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-semibold shadow-lg shadow-red-950/10 active:scale-95 transition cursor-pointer"
                >
                  <XCircle size={14} />
                  <span>Tolak (Reject)</span>
                </button>

              </div>

              {/* Current inspector signature */}
              <div className="pt-2 flex justify-between text-[10px] text-slate-400 font-semibold border-t border-slate-100">
                <span>Pemeriksa: {currentUser.nama}</span>
                <span>Role: Petugas Mutu Gudang Dinas</span>
              </div>

            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-10 shadow-sm text-center text-slate-400 font-semibold">
              Tidak ada batch tembakau yang tersedia untuk QC.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
