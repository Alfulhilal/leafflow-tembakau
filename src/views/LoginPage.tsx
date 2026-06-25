import React, { useState } from 'react';
import { Leaf, Lock, Mail, Users, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { Role } from '../types';
import { initialUsers } from '../dummyData';

interface LoginPageProps {
  onLoginSuccess: (user: any) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('Petani');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Quick Login preset credentials
  const demoUsers = [
    { label: 'Petani (Sumenep)', email: 'petani@leafflow.com', role: 'Petani' as Role },
    { label: 'Petani (Pamekasan)', email: 'slamet@leafflow.com', role: 'Petani' as Role },
    { label: 'Pengepul (Bluto)', email: 'pengepul@leafflow.com', role: 'Pengepul' as Role },
    { label: 'Gudang (Larangan)', email: 'gudang@leafflow.com', role: 'Gudang' as Role },
    { label: 'Industri (Garam)', email: 'industri@leafflow.com', role: 'Industri' as Role },
    { label: 'Admin (Dinas)', email: 'admin@leafflow.com', role: 'Admin' as Role }
  ];

  const handleQuickLogin = (demo: typeof demoUsers[0]) => {
    setEmail(demo.email);
    setPassword('password');
    setRole(demo.role);
    setErrorMsg('');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Check match in dummyData
    const foundUser = initialUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role
    );

    if (foundUser && password === 'password') {
      onLoginSuccess(foundUser);
    } else {
      setErrorMsg('Email, Password, atau Peran yang dipilih salah. (Gunakan Tombol Demo di bawah!)');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!name || !email || !password || !phone || !address) {
      setErrorMsg('Harap lengkapi semua field registrasi.');
      return;
    }

    // Simulate successful registration
    setSuccessMsg(`Pendaftaran berhasil! Akun ${role} baru terdaftar. Silakan login.`);
    setTimeout(() => {
      setIsRegistering(false);
      setEmail(email);
      setPassword('');
      setErrorMsg('');
      setSuccessMsg('');
    }, 2000);
  };

  return (
    <div className="min-h-screen w-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Decorative agronomy pattern background */}
      <div className="agri-pattern absolute inset-0 opacity-5 pointer-events-none"></div>
      
      {/* Decorative ambient color blur blobs */}
      <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-60"></div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* Left column: Agritech Branding Card */}
        <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-8 text-white flex flex-col justify-between shadow-xl relative overflow-hidden">
          {/* Subtle plantation background overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 mix-blend-overlay"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=600')` 
            }}
          ></div>
          
          <div className="relative z-10 flex items-center gap-2">
            <Leaf className="h-6 w-6 text-emerald-400" />
            <span className="font-display font-bold text-lg text-emerald-400">LeafFlow</span>
          </div>

          <div className="relative z-10 space-y-6 my-10">
            <h2 className="text-3xl font-display font-extrabold leading-tight">
              Selamat Datang di Portal <br />
              <span className="bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                Rantai Pasok Tembakau
              </span>
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Silakan masuk ke akun Anda berdasarkan peran masing-masing untuk mengelola panen, menguji kualitas, memproses pesanan logistik, dan mengunduh laporan analitik tembakau Madura.
            </p>
            
            <div className="space-y-3.5 pt-4">
              {[
                'Logistik Transparan & Terlacak',
                'Peta Jalur Pengiriman Real-Time',
                'Analitik Data Panen & Penjualan'
              ].map((text, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300">
                  <div className="h-4 w-4 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center shrink-0">
                    <Check size={10} className="stroke-[3]" />
                  </div>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 text-[10px] text-slate-500 border-t border-slate-800/80 pt-4">
            Keamanan data terjamin. Dinas Perkebunan Pamekasan &copy; 2026.
          </div>
        </div>

        {/* Right column: Form and Selector */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 md:p-10">
            
            {/* Tab switch header */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-display font-bold text-slate-900">
                {isRegistering ? 'Registrasi Akun Baru' : 'Masuk ke Platform'}
              </h3>
              <button 
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 underline"
              >
                {isRegistering ? 'Sudah punya akun? Login' : 'Belum punya akun? Register'}
              </button>
            </div>

            {/* Notifications messages */}
            {errorMsg && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 text-xs font-semibold border border-red-100">
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-semibold border border-emerald-100 flex items-center gap-2">
                <ShieldCheck size={16} />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Forms */}
            {!isRegistering ? (
              // Login Form
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Peran / Role Anda</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as Role)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs font-medium text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 appearance-none cursor-pointer"
                    >
                      <option value="Petani">👨‍🌾 Petani (Farmer)</option>
                      <option value="Pengepul">🤝 Pengepul (Local Collector)</option>
                      <option value="Gudang">🏢 Gudang QC (Warehouse Inspector)</option>
                      <option value="Industri">🏭 Industri Rokok (Cigarette Manufacturer)</option>
                      <option value="Admin">🛡️ Admin Dinas Perkebunan (System Admin)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Alamat Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Kata Sandi</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-xs text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-lg shadow-emerald-900/10 active:scale-98 transition duration-200 cursor-pointer"
                >
                  <span>Masuk Platform</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            ) : (
              // Register Form
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Peran Pendaftaran</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as Role)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="Petani">👨‍🌾 Petani</option>
                      <option value="Pengepul">🤝 Pengepul</option>
                      <option value="Gudang">🏢 Gudang</option>
                      <option value="Industri">🏭 Industri</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Nama Lengkap</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nama Lengkap"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@leafflow.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">No HP</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0812xxxx"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Kata Sandi</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Kata Sandi Baru"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Alamat Lengkap</label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Contoh: Desa Guluk-Guluk, Sumenep, Madura"
                    rows={2}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-3 text-xs text-slate-700 focus:outline-none focus:border-emerald-500 resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-lg active:scale-98 transition duration-200 cursor-pointer"
                >
                  Daftar Akun Baru
                </button>
              </form>
            )}

            {/* Quick Demo perspective logs */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 text-center">
                Demo Quick-Login: Klik untuk Memilih Akun Penguji
              </span>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {demoUsers.map((demo, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQuickLogin(demo)}
                    className="p-2 border border-slate-200 rounded-xl hover:border-emerald-400 hover:bg-emerald-50/20 text-left transition group cursor-pointer"
                  >
                    <p className="text-[10px] font-bold text-slate-800 truncate group-hover:text-emerald-700">
                      {demo.label}
                    </p>
                    <span className="inline-block mt-0.5 text-[8px] font-semibold text-slate-400 bg-slate-100 rounded px-1.5 py-0.2">
                      {demo.role}
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
