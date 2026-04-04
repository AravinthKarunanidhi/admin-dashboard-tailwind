import React from 'react';

const kpis = [
  {
    id: 1,
    label: 'Total Revenue',
    value: '$48,295',
    change: 12.5,
    icon: (
      <svg className="fill-current" width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" opacity="0" />
        <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1H8.32c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
      </svg>
    ),
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
  },
  {
    id: 2,
    label: 'Active Users',
    value: '8,342',
    change: 7.2,
    icon: (
      <svg className="fill-current" width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    ),
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    id: 3,
    label: 'New Orders',
    value: '1,594',
    change: -3.8,
    icon: (
      <svg className="fill-current" width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z" opacity="0" />
        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 5.9 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 23.45 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
      </svg>
    ),
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  {
    id: 4,
    label: 'Conversion Rate',
    value: '3.61%',
    change: 1.1,
    icon: (
      <svg className="fill-current" width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z" />
      </svg>
    ),
    color: 'text-green-500',
    bg: 'bg-green-500/10',
  },
];

function KPISummary() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
      {kpis.map((kpi) => {
        const badgeTone =
          kpi.change < 0
            ? 'text-red-700 bg-red-500/20'
            : kpi.change <= 8
              ? 'text-orange-700 bg-orange-500/20'
              : 'text-green-700 bg-green-500/20';
        const isPositive = kpi.change >= 0;
        return (
          <div key={kpi.id} className="flex flex-col bg-white dark:bg-gray-800 shadow-xs rounded-xl p-5">
            {/* Icon */}
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${kpi.bg} ${kpi.color} mb-4 shrink-0`}>
              {kpi.icon}
            </div>
            {/* Label */}
            <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase mb-1 truncate">
              {kpi.label}
            </div>
            {/* Value + Change */}
            <div className="flex items-end justify-between gap-2 mt-auto">
              <div className="text-2xl font-bold text-gray-800 dark:text-gray-100 tabular-nums">
                {kpi.value}
              </div>
              <div className={`inline-flex items-center gap-0.5 text-sm font-medium px-1.5 rounded-full ${badgeTone}`}>
                <svg
                  className={`fill-current ${isPositive ? '' : 'rotate-180'}`}
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M5 0l5 10H0z" />
                </svg>
                {isPositive ? '+' : ''}{kpi.change}%
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default KPISummary;
