import React from 'react';
import { kpiItems } from './kpiConfig.js';
import { kpiIcons } from './kpiIcons.jsx';
import KpiStatCard from './KpiStatCard';

function KPISummary() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
      {kpiItems.map(({ id, iconKey, ...rest }) => (
        <KpiStatCard key={id} {...rest} icon={kpiIcons[iconKey]} />
      ))}
    </div>
  );
}

export default KPISummary;
