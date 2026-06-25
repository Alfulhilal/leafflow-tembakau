export type Role = 'Petani' | 'Pengepul' | 'Gudang' | 'Industri' | 'Admin';

export interface User {
  id_user: string;
  nama: string;
  email: string;
  password?: string;
  role: Role;
  alamat: string;
  no_hp: string;
}

export interface Tembakau {
  id_tembakau: string;
  id_petani: string; // references User (Petani or Pengepul)
  petani_nama?: string; // display helper
  jenis_tembakau: string;
  daerah_asal: string; // e.g., Pamekasan, Sumenep, Sampang
  kadar_air: number; // in %
  grade: string; // e.g., Grade A, Grade B, Grade C
  stok: number; // in Kg
  harga_perkg: number; // in Rupiah
  foto: string; // URL or base64
  deskripsi?: string;
}

export type PesananStatus = 'Pesanan Dibuat' | 'Diproses' | 'Dalam Pengiriman' | 'Tiba di Gudang' | 'Selesai' | 'Dibatalkan';

export interface Pesanan {
  id_pesanan: string;
  id_pembeli: string; // references User
  pembeli_nama?: string; // display helper
  tanggal: string; // YYYY-MM-DD HH:mm
  status: PesananStatus;
  total_harga: number;
}

export interface DetailPesanan {
  id_detail: string;
  id_pesanan: string;
  id_tembakau: string;
  jenis_tembakau?: string; // display helper
  grade?: string; // display helper
  harga_perkg?: number; // display helper
  jumlah: number; // in Kg
  subtotal: number;
}

export interface Pengiriman {
  id_pengiriman: string;
  id_pesanan: string;
  kurir: string;
  lokasi_terkini: string; // e.g. "Sumenep Outpost", "Pamekasan Transit"
  estimasi_tiba: string; // YYYY-MM-DD or time duration
  status_pengiriman: PesananStatus;
}

export interface Transaksi {
  id_transaksi: string;
  id_pesanan: string;
  metode_bayar: string; // e.g. "Transfer Bank", "LeafPay", "COD"
  tanggal_bayar: string;
  total_pay: number; // total_bayar
}

export interface ReferensiHarga {
  jenis_tembakau: string;
  grade: string;
  harga_acuan: number; // reference price set by Admin
}

export const formatRupiah = (value: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
};

