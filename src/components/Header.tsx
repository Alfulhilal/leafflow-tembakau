import React, { useState } from 'react';
import { Bell, ShieldAlert, Sparkles, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { Role } from '../types';

interface HeaderProps {
  title: string;
  currentUser: { nama: string; role: Role; email: string };
  onRoleSwitch: (newRole: Role) => void;
}

export const Header: React.FC<HeaderProps> = ({ title, currentUser, onRoleSwitch }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  // Mock system notifications
  const notifications = [
    {
      id: 1,
      type: 'success',
      text: 'Quality Control Tembakau Virginia (T-001) lulus uji!',
      time: '5 mnt yang lalu',
      icon: CheckCircle2,
      color: 'text-emerald-500'
    },
    {
      id: 2,
      type: 'warning',
      text: 'Batch Rajangan (T-005) butuh jemur ulang (kadar air 17%)',
      time: '1 jam yang lalu',
      icon: AlertCircle,
      color: 'text-amber-500'
    },
    {
      id: 3,
      type: 'info',
      text: 'PT Gudang Garam membuat pesanan baru P-102.',
      time: '2 jam yang lalu',
      icon: Sparkles,
      color: 'text-blue-500'
    }
  ];

  const roles: Role[] = ['Petani', 'Pengepul', 'Gudang', 'Industri', 'Admin'];

  return (
    <header className="bg-white border-b border-slate-200 h-16 px-6 flex items-center justify-between shrink-0 shadow-sm relative z-20">
      {/* Title */}
      <div>
        <h1 className="text-xl font-display font-bold text-slate-900 capitalize tracking-tight">
          {title}
        </h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Demo Switcher */}
        <div className="relative">
          <button
            onClick={() => {
              setShowRoleSelector(!showRoleSelector);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/50 transition-all cursor-pointer"
          >
            <RefreshCw size={12} className="animate-spin" style={{ animationDuration: '4s' }} />
            <span>Perspektif: {currentUser.role}</span>
          </button>

          {showRoleSelector && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-30 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-2 border-b border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Pilih Aktor Demo</span>
              </div>
              {roles.map((r) => (
                <button
                  key={r}
                  onClick={() => {
                    onRoleSwitch(r);
                    setShowRoleSelector(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs transition-colors hover:bg-slate-50 flex items-center justify-between ${
                    currentUser.role === r ? 'font-bold text-emerald-600 bg-emerald-50/40' : 'text-slate-700'
                  }`}
                >
                  <span>{r}</span>
                  {currentUser.role === r && <span className="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowRoleSelector(false);
            }}
            className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-slate-100 rounded-lg transition-all relative cursor-pointer"
          >
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-emerald-600 rounded-full border border-white animate-pulse"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-30 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <span className="font-display font-semibold text-xs text-slate-800">Notifikasi Rantai Pasok</span>
                <span className="text-[10px] text-emerald-600 font-medium">3 Baru</span>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {notifications.map((notif) => {
                  const Icon = notif.icon;
                  return (
                    <div key={notif.id} className="p-3 hover:bg-slate-50 transition-colors flex gap-3">
                      <Icon className={`h-4 w-4 shrink-0 mt-0.5 ${notif.color}`} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-600 leading-normal">{notif.text}</p>
                        <span className="text-[10px] text-slate-400 mt-1 block">{notif.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="p-2 text-center border-t border-slate-100 bg-slate-50/50 rounded-b-xl">
                <button className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700">Tandai Semua Terbaca</button>
              </div>
            </div>
          )}
        </div>

        {/* User Info Avatar */}
        <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
          <div className="h-8 w-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-display font-semibold text-xs shadow-md">
            {currentUser.nama.charAt(0)}
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-semibold text-slate-800 leading-tight truncate max-w-28">{currentUser.nama}</p>
            <span className="text-[9px] text-slate-400 font-medium uppercase tracking-wider">{currentUser.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
