import React from 'react';
import { Tembakau, Pesanan } from '../types';

interface AnalyticsChartsProps {
  tobaccoList: Tembakau[];
  orders: Pesanan[];
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ tobaccoList, orders }) => {
  
  // 1. Line Chart Data (Sales Trend Jan - Jun 2026)
  // Let's create dummy sales path coordinates based on orders.
  const salesHistory = [
    { month: 'Jan', sales: 12 }, // In Millions Rp
    { month: 'Feb', sales: 19 },
    { month: 'Mar', sales: 15 },
    { month: 'Apr', sales: 28 },
    { month: 'May', sales: 34 },
    { month: 'Jun', sales: 45 }
  ];

  // SVG dimensions for Line Chart
  const lineW = 500;
  const lineH = 200;
  const padding = 40;
  const chartW = lineW - padding * 2;
  const chartH = lineH - padding * 2;

  const maxVal = 50;
  const getX = (index: number) => padding + (index * (chartW / (salesHistory.length - 1)));
  const getY = (value: number) => lineH - padding - ((value / maxVal) * chartH);

  // Generate Path
  let linePath = '';
  let areaPath = '';
  
  if (salesHistory.length > 0) {
    linePath = `M ${getX(0)} ${getY(salesHistory[0].sales)}`;
    areaPath = `M ${getX(0)} ${lineH - padding} L ${getX(0)} ${getY(salesHistory[0].sales)}`;
    
    for (let i = 1; i < salesHistory.length; i++) {
      linePath += ` L ${getX(i)} ${getY(salesHistory[i].sales)}`;
      areaPath += ` L ${getX(i)} ${getY(salesHistory[i].sales)}`;
    }
    
    areaPath += ` L ${getX(salesHistory.length - 1)} ${lineH - padding} Z`;
  }

  // 2. Pie Chart / Doughnut Chart (Tobacco Types Split)
  const typesData = tobaccoList.reduce((acc: { [key: string]: number }, curr) => {
    acc[curr.jenis_tembakau] = (acc[curr.jenis_tembakau] || 0) + curr.stok;
    return acc;
  }, {});

  const totalTypesStok = Object.values(typesData).reduce((a, b) => a + b, 0) || 1;
  const typesColors: { [key: string]: string } = {
    'Virginia': 'stroke-emerald-600 fill-none text-emerald-600',
    'Na Oogst': 'stroke-green-400 fill-none text-green-400',
    'Rajangan': 'stroke-lime-500 fill-none text-lime-500',
    'Default': 'stroke-slate-300 fill-none text-slate-300'
  };

  // Convert to doughnut segments
  // Radius = 50, Circumference = 2 * PI * R = 314.15
  const radius = 50;
  const circ = 2 * Math.PI * radius; // 314.159
  let accumulatedPercent = 0;

  const doughnutSegments = Object.keys(typesData).map((type) => {
    const value = typesData[type];
    const percentage = (value / totalTypesStok) * 100;
    const strokeDash = (percentage / 100) * circ;
    const strokeOffset = circ - (accumulatedPercent / 100) * circ;
    accumulatedPercent += percentage;

    return {
      type,
      percentage: Math.round(percentage),
      stok: value,
      strokeDash: `${strokeDash} ${circ}`,
      strokeOffset,
      colorClass: typesColors[type] || typesColors['Default']
    };
  });

  // 3. Bar Chart Data (Distribution across Regions)
  const regionsData = tobaccoList.reduce((acc: { [key: string]: number }, curr) => {
    acc[curr.daerah_asal] = (acc[curr.daerah_asal] || 0) + curr.stok;
    return acc;
  }, {
    'Sumenep': 0,
    'Pamekasan': 0,
    'Sampang': 0,
    'Bangkalan': 0
  });

  const maxRegionVal = Math.max(...Object.values(regionsData), 1000);
  const regionsList = Object.keys(regionsData).map(region => ({
    region,
    stok: regionsData[region]
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* 1. Line Chart Widget */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h4 className="text-sm font-bold text-slate-800 font-display">Penjualan Tembakau</h4>
            <span className="text-xs text-slate-400">Total volume penjualan (Juta Rp)</span>
          </div>
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">6 Bulan Terakhir</span>
        </div>

        <div className="w-full relative">
          <svg viewBox={`0 0 ${lineW} ${lineH}`} className="w-full h-auto overflow-visible">
            <defs>
              <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            
            {/* Grid Lines */}
            {[0, 1, 2, 3, 4].map((grid, index) => {
              const val = (maxVal / 4) * grid;
              const y = getY(val);
              return (
                <g key={index} className="opacity-40">
                  <line 
                    x1={padding} 
                    y1={y} 
                    x2={lineW - padding} 
                    y2={y} 
                    stroke="#cbd5e1" 
                    strokeWidth="1" 
                    strokeDasharray="4 4" 
                  />
                  <text 
                    x={padding - 10} 
                    y={y + 4} 
                    textAnchor="end" 
                    className="text-[10px] fill-slate-400 font-medium"
                  >
                    {val}M
                  </text>
                </g>
              );
            })}

            {/* Shaded Area Under Curve */}
            {areaPath && <path d={areaPath} fill="url(#salesGrad)" />}

            {/* Main Sales Line */}
            {linePath && (
              <path 
                d={linePath} 
                fill="none" 
                stroke="#059669" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            )}

            {/* Interactive Dots */}
            {salesHistory.map((pt, idx) => {
              const cx = getX(idx);
              const cy = getY(pt.sales);
              return (
                <g key={idx} className="group/dot cursor-pointer">
                  <circle 
                    cx={cx} 
                    cy={cy} 
                    r="6" 
                    fill="#ffffff" 
                    stroke="#059669" 
                    strokeWidth="3" 
                    className="transition duration-150 hover:r-8 hover:stroke-emerald-500" 
                  />
                  <circle 
                    cx={cx} 
                    cy={cy} 
                    r="12" 
                    fill="#059669" 
                    fillOpacity="0" 
                    className="hover:fill-opacity-10 transition duration-150" 
                  />
                  <text 
                    x={cx} 
                    y={cy - 12} 
                    textAnchor="middle" 
                    className="text-[10px] font-bold fill-slate-800 opacity-0 group-hover/dot:opacity-100 transition-opacity bg-slate-900 duration-150"
                  >
                    Rp {pt.sales}M
                  </text>
                </g>
              );
            })}

            {/* X Axis Labels */}
            {salesHistory.map((pt, idx) => (
              <text 
                key={idx} 
                x={getX(idx)} 
                y={lineH - padding + 20} 
                textAnchor="middle" 
                className="text-[10px] fill-slate-400 font-semibold"
              >
                {pt.month}
              </text>
            ))}
          </svg>
        </div>
      </div>

      {/* 2. Doughnut / Pie Chart Widget */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h4 className="text-sm font-bold text-slate-800 font-display">Jenis Tembakau</h4>
            <span className="text-xs text-slate-400">Distribusi stok berdasarkan varietas</span>
          </div>
        </div>

        <div className="flex items-center justify-around gap-4 flex-1">
          {/* Doughnut SVG */}
          <div className="relative w-36 h-36">
            <svg viewBox="0 0 120 120" className="w-full h-full transform -rotate-90">
              {doughnutSegments.length === 0 ? (
                <circle cx="60" cy="60" r={radius} className="stroke-slate-100 fill-none" strokeWidth="16" />
              ) : (
                doughnutSegments.map((seg, idx) => (
                  <circle
                    key={idx}
                    cx="60"
                    cy="60"
                    r={radius}
                    className={`${seg.colorClass.split(' ')[0]} fill-none transition-all duration-500`}
                    strokeWidth="16"
                    strokeDasharray={seg.strokeDash}
                    strokeDashoffset={seg.strokeOffset}
                    strokeLinecap="round"
                  />
                ))
              )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xs text-slate-400 font-medium">Total Stok</span>
              <span className="text-sm font-bold text-slate-800">
                {(totalTypesStok / 1000).toFixed(1)} Ton
              </span>
            </div>
          </div>

          {/* Legends */}
          <div className="flex flex-col gap-2.5">
            {doughnutSegments.map((seg, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${
                  seg.type === 'Virginia' ? 'bg-emerald-600' :
                  seg.type === 'Na Oogst' ? 'bg-green-400' : 'bg-lime-500'
                }`}></span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-slate-700">{seg.type}</span>
                  <span className="text-[10px] text-slate-400">
                    {seg.stok.toLocaleString('id-ID')} Kg ({seg.percentage}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Bar Chart Widget */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h4 className="text-sm font-bold text-slate-800 font-display">Produksi Wilayah</h4>
            <span className="text-xs text-slate-400">Total pasokan tembakau per Kabupaten</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 justify-center flex-1">
          {regionsList.map((item, idx) => {
            const percentage = (item.stok / maxRegionVal) * 100;
            return (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-slate-700">
                  <span>Kab. {item.region}</span>
                  <span className="font-bold">{item.stok.toLocaleString('id-ID')} Kg</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden relative">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-green-400 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${Math.max(percentage, 3)}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
    </div>
  );
};
