import { User, Tembakau, Pesanan, DetailPesanan, Pengiriman, Transaksi, ReferensiHarga, formatRupiah } from './types';

// Mock Users
export const initialUsers: User[] = [
  {
    id_user: 'U-001',
    nama: 'Pak Joko (Petani Sumenep)',
    email: 'petani@leafflow.com',
    password: 'password',
    role: 'Petani',
    alamat: 'Desa Guluk-Guluk, Sumenep, Madura',
    no_hp: '081234567890'
  },
  {
    id_user: 'U-002',
    nama: 'Pak Slamet (Petani Pamekasan)',
    email: 'slamet@leafflow.com',
    password: 'password',
    role: 'Petani',
    alamat: 'Kecamatan Kadur, Pamekasan, Madura',
    no_hp: '081234567891'
  },
  {
    id_user: 'U-003',
    nama: 'Haji Munif (Pengepul Madura)',
    email: 'pengepul@leafflow.com',
    password: 'password',
    role: 'Pengepul',
    alamat: 'Kecamatan Bluto, Sumenep, Madura',
    no_hp: '082345678901'
  },
  {
    id_user: 'U-004',
    nama: 'Gudang Central Pamekasan',
    email: 'gudang@leafflow.com',
    password: 'password',
    role: 'Gudang',
    alamat: 'Kawasan Industri Larangan, Pamekasan, Madura',
    no_hp: '083456789012'
  },
  {
    id_user: 'U-005',
    nama: 'PT Gudang Garam Tbk',
    email: 'industri@leafflow.com',
    password: 'password',
    role: 'Industri',
    alamat: 'Kediri, Jawa Timur (Kantor Cabang Madura)',
    no_hp: '084567890123'
  },
  {
    id_user: 'U-006',
    nama: 'PT Djarum Kudus',
    email: 'djarum@leafflow.com',
    password: 'password',
    role: 'Industri',
    alamat: 'Kudus, Jawa Tengah (Kantor Perwakilan Pamekasan)',
    no_hp: '084567890124'
  },
  {
    id_user: 'U-007',
    nama: 'Dewi Lestari (System Admin)',
    email: 'admin@leafflow.com',
    password: 'password',
    role: 'Admin',
    alamat: 'Kantor Dinas Perkebunan Pamekasan, Madura',
    no_hp: '089999999999'
  }
];

// Mock Reference Prices (Kelola Harga Acuan by Admin)
export const initialReferensiHarga: ReferensiHarga[] = [
  { jenis_tembakau: 'Virginia', grade: 'Grade A', harga_acuan: 40000 },
  { jenis_tembakau: 'Virginia', grade: 'Grade B', harga_acuan: 34000 },
  { jenis_tembakau: 'Virginia', grade: 'Grade C', harga_acuan: 28000 },
  { jenis_tembakau: 'Na Oogst', grade: 'Grade A', harga_acuan: 36000 },
  { jenis_tembakau: 'Na Oogst', grade: 'Grade B', harga_acuan: 31000 },
  { jenis_tembakau: 'Na Oogst', grade: 'Grade C', harga_acuan: 25000 },
  { jenis_tembakau: 'Rajangan', grade: 'Grade A', harga_acuan: 35000 },
  { jenis_tembakau: 'Rajangan', grade: 'Grade B', harga_acuan: 29000 },
  { jenis_tembakau: 'Rajangan', grade: 'Grade C', harga_acuan: 23000 }
];

// Mock Tobacco Listings (Tembakau)
export const initialTobacco: Tembakau[] = [
  {
    id_tembakau: 'T-001',
    id_petani: 'U-002',
    petani_nama: 'Pak Slamet',
    jenis_tembakau: 'Virginia',
    daerah_asal: 'Pamekasan',
    kadar_air: 12,
    grade: 'Grade A',
    stok: 1200,
    harga_perkg: 38000,
    foto: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=600',
    deskripsi: 'Tembakau Virginia Pamekasan berkualitas tinggi. Daun dipetik pada puncak kematangan, dirajang halus, dan dijemur di bawah sinar matahari langsung dengan kadar air terkontrol 12%. Warna kuning keemasan yang sempurna.'
  },
  {
    id_tembakau: 'T-002',
    id_petani: 'U-001',
    petani_nama: 'Pak Joko',
    jenis_tembakau: 'Na Oogst',
    daerah_asal: 'Sumenep',
    kadar_air: 14,
    grade: 'Grade B',
    stok: 850,
    harga_perkg: 32000,
    foto: 'https://images.unsplash.com/photo-1527335448663-17abf5016f46?auto=format&fit=crop&q=80&w=600',
    deskripsi: 'Tembakau Na Oogst dari Sumenep, memiliki aroma yang kuat dan rasa gurih yang khas. Sangat cocok untuk bahan baku rokok kretek maupun cerutu lokal.'
  },
  {
    id_tembakau: 'T-003',
    id_petani: 'U-001',
    petani_nama: 'Pak Joko',
    jenis_tembakau: 'Rajangan',
    daerah_asal: 'Sampang',
    kadar_air: 15,
    grade: 'Grade B',
    stok: 1500,
    harga_perkg: 30000,
    foto: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&q=80&w=600',
    deskripsi: 'Tembakau rajangan halus khas Sampang. Pengeringan merata dengan aroma gurih manis alami khas tanah Madura barat. Sangat diminati pabrik rokok.'
  },
  {
    id_tembakau: 'T-004',
    id_petani: 'U-003', // Pengepul locally holds this after buying from farmers
    petani_nama: 'Haji Munif (Pengepul)',
    jenis_tembakau: 'Virginia',
    daerah_asal: 'Pamekasan',
    kadar_air: 11,
    grade: 'Grade A',
    stok: 2400,
    harga_perkg: 39500,
    foto: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=600',
    deskripsi: 'Stok tembakau Virginia Grade A hasil sortiran ketat dari petani-petani binaan di Pamekasan. Kering sempurna dengan aroma harum madu.'
  },
  {
    id_tembakau: 'T-005',
    id_petani: 'U-002',
    petani_nama: 'Pak Slamet',
    jenis_tembakau: 'Rajangan',
    daerah_asal: 'Bangkalan',
    kadar_air: 16,
    grade: 'Grade C',
    stok: 900,
    harga_perkg: 24000,
    foto: 'https://images.unsplash.com/photo-1527335448663-17abf5016f46?auto=format&fit=crop&q=80&w=600',
    deskripsi: 'Tembakau Rajangan Bangkalan dengan rasa mantap. Sangat ekonomis dengan kadar air sedikit basah 16% namun rajangan tebal berkarakter.'
  }
];

// Mock Orders
export const initialOrders: Pesanan[] = [
  {
    id_pesanan: 'P-101',
    id_pembeli: 'U-003', // Haji Munif (Pengepul) bought from Pak Slamet
    pembeli_nama: 'Haji Munif (Pengepul)',
    tanggal: '2026-06-21 09:30',
    status: 'Selesai',
    total_harga: 38000000 // 1000 kg of T-001
  },
  {
    id_pesanan: 'P-102',
    id_pembeli: 'U-005', // PT Gudang Garam bought from Haji Munif
    pembeli_nama: 'PT Gudang Garam Tbk',
    tanggal: '2026-06-23 14:15',
    status: 'Dalam Pengiriman',
    total_harga: 79000000 // 2000 kg of T-004
  },
  {
    id_pesanan: 'P-103',
    id_pembeli: 'U-006', // PT Djarum bought from Pak Joko
    pembeli_nama: 'PT Djarum Kudus',
    tanggal: '2026-06-24 11:00',
    status: 'Diproses',
    total_harga: 25600000 // 800 kg of T-002
  },
  {
    id_pesanan: 'P-104',
    id_pembeli: 'U-003', // Pengepul buys from Pak Joko
    pembeli_nama: 'Haji Munif (Pengepul)',
    tanggal: '2026-06-25 08:45',
    status: 'Pesanan Dibuat',
    total_harga: 15000000 // 500 kg of T-003
  }
];

// Mock Order Details
export const initialOrderDetails: DetailPesanan[] = [
  {
    id_detail: 'DP-001',
    id_pesanan: 'P-101',
    id_tembakau: 'T-001',
    jenis_tembakau: 'Virginia',
    grade: 'Grade A',
    harga_perkg: 38000,
    jumlah: 1000,
    subtotal: 38000000
  },
  {
    id_detail: 'DP-002',
    id_pesanan: 'P-102',
    id_tembakau: 'T-004',
    jenis_tembakau: 'Virginia',
    grade: 'Grade A',
    harga_perkg: 39500,
    jumlah: 2000,
    subtotal: 79000000
  },
  {
    id_detail: 'DP-003',
    id_pesanan: 'P-103',
    id_tembakau: 'T-002',
    jenis_tembakau: 'Na Oogst',
    grade: 'Grade B',
    harga_perkg: 32000,
    jumlah: 800,
    subtotal: 25600000
  },
  {
    id_detail: 'DP-004',
    id_pesanan: 'P-104',
    id_tembakau: 'T-003',
    jenis_tembakau: 'Rajangan',
    grade: 'Grade B',
    harga_perkg: 30000,
    jumlah: 500,
    subtotal: 15000000
  }
];

// Mock Shipments (Pengiriman)
export const initialShipments: Pengiriman[] = [
  {
    id_pengiriman: 'SH-001',
    id_pesanan: 'P-101',
    kurir: 'Madura Express Logistik',
    lokasi_terkini: 'Gudang Central Pamekasan',
    estimasi_tiba: 'Tiba di Tujuan',
    status_pengiriman: 'Selesai'
  },
  {
    id_pengiriman: 'SH-002',
    id_pesanan: 'P-102',
    kurir: 'Trans Madura Cargo (Truk B 9245 WDA)',
    lokasi_terkini: 'Jembatan Suramadu (Sisi Surabaya)',
    estimasi_tiba: '2 Jam Lagi',
    status_pengiriman: 'Dalam Pengiriman'
  },
  {
    id_pengiriman: 'SH-003',
    id_pesanan: 'P-103',
    kurir: 'Logistik Tembakau Rakyat',
    lokasi_terkini: 'Pengepakan Guluk-Guluk, Sumenep',
    estimasi_tiba: '1 Hari Lagi',
    status_pengiriman: 'Diproses'
  },
  {
    id_pengiriman: 'SH-004',
    id_pesanan: 'P-104',
    kurir: 'Belum Ditentukan',
    lokasi_terkini: 'Kebun Tani Sampang',
    estimasi_tiba: 'Belum Dikirim',
    status_pengiriman: 'Pesanan Dibuat'
  }
];

// Mock Transactions (Transaksi)
export const initialTransactions: Transaksi[] = [
  {
    id_transaksi: 'TX-001',
    id_pesanan: 'P-101',
    metode_bayar: 'Transfer Bank Mandiri',
    tanggal_bayar: '2026-06-21 10:00',
    total_pay: 38000000
  },
  {
    id_transaksi: 'TX-002',
    id_pesanan: 'P-102',
    metode_bayar: 'LeafPay Escrow',
    tanggal_bayar: '2026-06-23 14:30',
    total_pay: 79000000
  },
  {
    id_transaksi: 'TX-003',
    id_pesanan: 'P-103',
    metode_bayar: 'Transfer Bank BCA',
    tanggal_bayar: '2026-06-24 11:15',
    total_pay: 25600000
  }
];

// Mock Quality Control Statuses (for Gudang / QC actor)
export interface QualityControlCheck {
  id_qc: string;
  id_tembakau: string;
  pemeriksa: string;
  tanggal_qc: string;
  kadar_air_uji: number;
  grade_uji: string;
  status_qc: 'Lulus QC' | 'Revisi Data' | 'Tolak Produk' | 'Belum Diperiksa';
  catatan: string;
}

export const initialQCList: QualityControlCheck[] = [
  {
    id_qc: 'QC-001',
    id_tembakau: 'T-001',
    pemeriksa: 'Agus Salim (Gudang Central)',
    tanggal_qc: '2026-06-22 08:00',
    kadar_air_uji: 12,
    grade_uji: 'Grade A',
    status_qc: 'Lulus QC',
    catatan: 'Kadar air tepat 12%. Warna keemasan merata. Rajangan halus berkualitas tinggi.'
  },
  {
    id_qc: 'QC-002',
    id_tembakau: 'T-002',
    pemeriksa: 'Agus Salim (Gudang Central)',
    tanggal_qc: '2026-06-24 15:30',
    kadar_air_uji: 14,
    grade_uji: 'Grade B',
    status_qc: 'Lulus QC',
    catatan: 'Kadar air 14% aman untuk penyimpanan jangka sedang. Sesuai pesanan.'
  },
  {
    id_qc: 'QC-003',
    id_tembakau: 'T-003',
    pemeriksa: 'Belum Diperiksa',
    tanggal_qc: '-',
    kadar_air_uji: 15,
    grade_uji: 'Grade B',
    status_qc: 'Belum Diperiksa',
    catatan: 'Menunggu pengiriman tiba di gudang pemeriksaan.'
  },
  {
    id_qc: 'QC-005',
    id_tembakau: 'T-005',
    pemeriksa: 'Agus Salim (Gudang Central)',
    tanggal_qc: '2026-06-25 11:20',
    kadar_air_uji: 17,
    grade_uji: 'Grade C',
    status_qc: 'Revisi Data',
    catatan: 'Kadar air melebihi batas standard (17%). Petani disarankan menjemur ulang selama 1 hari.'
  }
];


