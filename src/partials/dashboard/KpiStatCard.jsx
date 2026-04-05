import React from 'react';
import ChangeBadge from './ChangeBadge';

function KpiStatCard({ label, value, change, icon, accent }) {
  return (
    <div className="flex flex-col bg-white dark:bg-gray-800 shadow-xs rounded-xl p-5">
      <div
        className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${accent.bg} ${accent.color} mb-4 shrink-0`}
      >
        {icon}
      </div>
      <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase mb-1 truncate">
        {label}
      </div>
      <div className="flex items-end justify-between gap-2 mt-auto">
        <div className="text-2xl font-bold text-gray-800 dark:text-gray-100 tabular-nums">{value}</div>
        <ChangeBadge change={change} />
      </div>
    </div>
  );
}

export default KpiStatCard;
