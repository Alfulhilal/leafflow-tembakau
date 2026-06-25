import React from 'react';
import { 
  LayoutDashboard, 
  Leaf, 
  ShoppingCart, 
  Truck, 
  FileBarChart, 
  User, 
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Role } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: { nama: string; role: Role; email: string };
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  currentUser,
  onLogout
}) => {
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Petani', 'Pengepul', 'Gudang', 'Industri', 'Admin'] },
    { id: 'tembakau', label: 'Daftar Tembakau', icon: Leaf, roles: ['Petani', 'Pengepul', 'Gudang', 'Industri', 'Admin'] },
    { id: 'pesanan', label: 'Pesanan', icon: ShoppingCart, roles: ['Petani', 'Pengepul', 'Gudang', 'Industri', 'Admin'] },
    { id: 'pengiriman', label: 'Tracking Pengiriman', icon: Truck, roles: ['Petani', 'Pengepul', 'Gudang', 'Industri', 'Admin'] },
    { id: 'laporan', label: 'Laporan Analitik', icon: FileBarChart, roles: ['Pengepul', 'Gudang', 'Industri', 'Admin'] },
    { id: 'profil', label: 'Profil Saya', icon: User, roles: ['Petani', 'Pengepul', 'Gudang', 'Industri', 'Admin'] },
  ];

  // Filter menu based on user role
  const filteredMenu = menuItems.filter(item => item.roles.includes(currentUser.role));

  return (
    <aside 
      className={`bg-slate-900 text-white flex flex-col transition-all duration-300 relative border-r border-slate-800 shadow-xl ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="p-6 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="bg-emerald-600 p-2 rounded-lg text-white shadow-lg shrink-0">
            <Leaf className="h-5 w-5 animate-pulse" />
          </div>
          {!isCollapsed && (
            <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
              LeafFlow
            </span>
          )}
        </div>
        
        {/* Collapse toggle button */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-7 bg-emerald-600 text-white p-1 rounded-full border-2 border-slate-900 hover:bg-emerald-500 hover:scale-110 transition shadow-md z-10 hidden md:block"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* User Badge */}
      <div className="p-4 border-b border-slate-800/60 bg-slate-950/20">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center font-display font-semibold text-white shadow-inner shrink-0">
            {currentUser.nama.charAt(0)}
          </div>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate text-slate-100">{currentUser.nama}</p>
              <span className="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/40 uppercase tracking-wider">
                {currentUser.role}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {filteredMenu.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group relative ${
                isActive 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-emerald-400 transition-colors'}`} />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
              
              {/* Tooltip on collapse */}
              {isCollapsed && (
                <div className="absolute left-24 bg-slate-950 text-white text-xs py-2 px-3 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-20 whitespace-nowrap shadow-xl border border-slate-800">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout Footer */}
      <div className="p-3 border-t border-slate-800">
        <button
          onClick={onLogout}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-all group relative`}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!isCollapsed && <span>Keluar</span>}
          
          {isCollapsed && (
            <div className="absolute left-24 bg-red-950 text-red-300 text-xs py-2 px-3 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-20 whitespace-nowrap shadow-xl border border-red-900/30">
              Keluar Sesi
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};
