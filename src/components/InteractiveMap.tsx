import React from 'react';
import { Truck, MapPin, Navigation, Clock, ShieldCheck } from 'lucide-react';
import { Pengiriman, PesananStatus } from '../types';

interface InteractiveMapProps {
  activeShipment: Pengiriman;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ activeShipment }) => {
  
  // Coordinate map for route checkpoints
  // x, y on a 500x250 coordinate system
  const checkpoints = [
    { name: 'Sumenep', label: 'Petani & Pengepul', x: 400, y: 70, status: 'Pesanan Dibuat' },
    { name: 'Pamekasan', label: 'Gudang QC Central', x: 290, y: 90, status: 'Diproses' },
    { name: 'Sampang', label: 'Transit Outpost', x: 190, y: 105, status: 'Dalam Pengiriman' },
    { name: 'Bangkalan', label: 'Pemeriksaan Logistik', x: 90, y: 110, status: 'Tiba di Gudang' },
    { name: 'Surabaya', label: 'Industri Rokok Hub', x: 45, y: 180, status: 'Selesai' }
  ];

  // Determine current stage index based on shipment status
  const statusStages: PesananStatus[] = [
    'Pesanan Dibuat',
    'Diproses',
    'Dalam Pengiriman',
    'Tiba di Gudang',
    'Selesai'
  ];

  const currentStageIndex = statusStages.indexOf(activeShipment.status_pengiriman);
  
  // Position of truck along path
  // Interpolated based on progress
  let truckPos = { x: checkpoints[0].x, y: checkpoints[0].y };
  if (currentStageIndex >= 0 && currentStageIndex < checkpoints.length) {
    truckPos = { 
      x: checkpoints[currentStageIndex].x, 
      y: checkpoints[currentStageIndex].y 
    };
  }

  // Generate Route Path String
  const pathD = `M ${checkpoints[0].x} ${checkpoints[0].y} ` + 
                `L ${checkpoints[1].x} ${checkpoints[1].y} ` + 
                `L ${checkpoints[2].x} ${checkpoints[2].y} ` + 
                `L ${checkpoints[3].x} ${checkpoints[3].y} ` + 
                `L ${checkpoints[4].x} ${checkpoints[4].y}`;

  // Progress Bar Width
  const progressPercent = ((currentStageIndex + 1) / statusStages.length) * 100;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
            {activeShipment.status_pengiriman}
          </span>
          <h3 className="text-lg font-bold text-slate-800 font-display mt-2">
            No Resi: {activeShipment.id_pengiriman}-{activeShipment.id_pesanan.split('-')[1]}
          </h3>
        </div>
        <div className="flex gap-2">
          <div className="text-right">
            <p className="text-xs text-slate-400">Kurir Pengirim</p>
            <p className="text-xs font-bold text-slate-700">{activeShipment.kurir}</p>
          </div>
        </div>
      </div>

      {/* Interactive Map Visual */}
      <div className="bg-slate-50 border border-slate-100 rounded-xl relative overflow-hidden h-72 w-full flex items-center justify-center">
        
        {/* Map Watermark grid */}
        <div className="agri-pattern absolute inset-0"></div>
        
        <svg viewBox="0 0 500 250" className="w-full h-full p-4 relative z-10 overflow-visible">
          <defs>
            {/* Soft shadow for nodes */}
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.1" />
            </filter>
            
            {/* Gradient path fill */}
            <linearGradient id="routeGrad" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>

          {/* Stylized island of Madura path */}
          <path 
            d="M 50 150 C 40 100, 100 80, 200 90 C 250 95, 300 80, 380 60 C 440 40, 480 60, 470 100 C 460 120, 410 120, 360 110 C 310 110, 250 130, 200 125 C 150 120, 100 135, 75 145 Z" 
            fill="#e2f0d9" 
            stroke="#c2dcb0" 
            strokeWidth="1.5" 
            filter="url(#shadow)" 
            className="opacity-70"
          />

          {/* Suramadu Bridge Connector */}
          <line x1="75" y1="135" x2="45" y2="180" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="3 3" />
          <text x="35" y="155" className="text-[7px] font-bold fill-slate-400 rotate-[50deg]">Suramadu</text>

          {/* Main Delivery Route Lane */}
          <path 
            d={pathD} 
            fill="none" 
            stroke="#cbd5e1" 
            strokeWidth="4" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />

          {/* Active completed route path */}
          {currentStageIndex > 0 && (
            <path 
              d={`M ${checkpoints[0].x} ${checkpoints[0].y} ` + 
                 checkpoints.slice(1, currentStageIndex + 1).map(c => `L ${c.x} ${c.y}`).join(' ')} 
              fill="none" 
              stroke="url(#routeGrad)" 
              strokeWidth="4.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="animate-dash-route"
            />
          )}

          {/* Drawing route lines */}
          {checkpoints.map((pt, idx) => {
            const isCompleted = idx <= currentStageIndex;
            const isActive = idx === currentStageIndex;
            
            return (
              <g key={idx} filter="url(#shadow)">
                {/* Node outer pulsing shell if active */}
                {isActive && (
                  <circle 
                    cx={pt.x} 
                    cy={pt.y} 
                    r="12" 
                    fill="#10b981" 
                    fillOpacity="0.25" 
                    className="animate-ping" 
                    style={{ animationDuration: '2s' }}
                  />
                )}
                
                {/* Node circle */}
                <circle 
                  cx={pt.x} 
                  cy={pt.y} 
                  r={isActive ? "7" : "5"} 
                  fill={isActive ? "#10b981" : isCompleted ? "#059669" : "#ffffff"} 
                  stroke={isCompleted ? "#10b981" : "#94a3b8"} 
                  strokeWidth="2" 
                />

                {/* City Labels */}
                <text 
                  x={pt.x} 
                  y={pt.y - 12} 
                  textAnchor="middle" 
                  className={`text-[9px] font-bold ${isActive ? 'fill-emerald-700 font-extrabold' : 'fill-slate-700'}`}
                >
                  {pt.name}
                </text>
                
                {/* Details subtitle */}
                <text 
                  x={pt.x} 
                  y={pt.y + 16} 
                  textAnchor="middle" 
                  className="text-[6.5px] fill-slate-400 font-medium"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}

          {/* Animated Truck Icon on the map */}
          <g transform={`translate(${truckPos.x - 10}, ${truckPos.y - 20})`} className="transition-all duration-1000 ease-in-out">
            {/* Background pill */}
            <rect width="20" height="14" rx="3" fill="#1e293b" />
            <path d="M 4 10 L 16 10" stroke="#ffffff" strokeWidth="1" />
            
            {/* Visual indicator triangle */}
            <path d="M 10 14 L 7 18 L 13 18 Z" fill="#1e293b" />
            
            <circle cx="5" cy="14" r="1.5" fill="#10b981" />
            <circle cx="15" cy="14" r="1.5" fill="#10b981" />
            <Truck size={8} className="text-white absolute translate-x-1.5 translate-y-[3px]" />
          </g>
        </svg>

        {/* Floating status card */}
        <div className="absolute bottom-4 left-4 right-4 glass-card p-3 rounded-lg border border-slate-200 shadow-md flex items-center justify-between z-15">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 text-white p-2 rounded-md">
              <Navigation size={16} className="animate-pulse" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Lokasi Terkini</p>
              <p className="text-xs font-bold text-slate-800">{activeShipment.lokasi_terkini}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
            <Clock size={16} className="text-emerald-600" />
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Estimasi Tiba</p>
              <p className="text-xs font-bold text-slate-800">{activeShipment.estimasi_tiba}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Timeline Tracker */}
      <div className="space-y-4">
        <div className="flex justify-between items-center text-xs font-semibold text-slate-400 uppercase">
          <span>Rute Pengiriman</span>
          <span>{Math.round(progressPercent)}% Selesai</span>
        </div>

        {/* Progress Bar container */}
        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-emerald-500 to-indigo-500 h-full rounded-full transition-all duration-1000 ease-in-out"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        {/* Timeline dots and labels */}
        <div className="grid grid-cols-5 text-center text-xs">
          {checkpoints.map((pt, idx) => {
            const isCompleted = idx <= currentStageIndex;
            const isActive = idx === currentStageIndex;
            return (
              <div key={idx} className="flex flex-col items-center gap-1.5 min-w-0">
                <div className={`h-6 w-6 rounded-full flex items-center justify-center border-2 ${
                  isActive 
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md animate-pulse-pin' 
                    : isCompleted 
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-600' 
                    : 'bg-white border-slate-200 text-slate-400'
                }`}>
                  {isCompleted && !isActive ? (
                    <ShieldCheck size={12} className="stroke-[3]" />
                  ) : (
                    <span className="text-[10px] font-bold">{idx + 1}</span>
                  )}
                </div>
                <span className={`font-semibold truncate max-w-full ${
                  isActive ? 'text-emerald-700 font-bold' : isCompleted ? 'text-slate-800' : 'text-slate-400'
                }`}>
                  {pt.name}
                </span>
                <span className="text-[8px] text-slate-400 uppercase tracking-tighter truncate max-w-full">
                  {pt.status.replace('Pesanan ', '')}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
