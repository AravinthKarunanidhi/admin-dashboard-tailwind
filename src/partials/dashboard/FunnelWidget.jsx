import React, { useMemo } from 'react';

const STAGES = [
  { label: 'Visitors', count: 12400 },
  { label: 'Signups', count: 3100 },
  { label: 'Orders', count: 980 },
  { label: 'Paid', count: 642 },
];

/** Single pass: pctOfTop scales by top stage; pctOfPrev uses running previous count. */
function buildFunnelRows(stages) {
  if (stages.length === 0) return [];

  const topCount = stages[0].count;
  const toPctOfTop = topCount > 0 ? 100 / topCount : 0;

  const rows = [];
  let prevCount = 0;

  for (let i = 0; i < stages.length; i += 1) {
    const stage = stages[i];
    const pctOfTop = stage.count * toPctOfTop;
    const pctOfPrev =
      i > 0 && prevCount > 0 ? (stage.count / prevCount) * 100 : null;

    rows.push({ stage, pctOfTop, pctOfPrev });
    prevCount = stage.count;
  }

  return rows;
}

function FunnelHeader({ stages }) {
  return (
    <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
      <h2 className="font-semibold text-gray-800 dark:text-gray-100">Funnel</h2>
      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
        {stages.map((stage, i) => (
          <React.Fragment key={stage.label}>
            {i > 0 && (
              <span className="text-gray-300 dark:text-gray-600 select-none" aria-hidden>
                →
              </span>
            )}
            <span className="font-medium text-gray-700 dark:text-gray-300">{stage.label}</span>
          </React.Fragment>
        ))}
      </p>
    </header>
  );
}

function FunnelProgressBar({ pctOfTop }) {
  return (
    <div className="h-2.5 rounded-full bg-gray-100 dark:bg-gray-700/80 overflow-hidden">
      <div
        className="h-full rounded-full bg-violet-500 dark:bg-violet-400 min-w-1"
        style={{ width: `${Math.max(pctOfTop, 1)}%` }}
      />
    </div>
  );
}

function FunnelStageRow({ stage, pctOfTop, pctOfPrev }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase">
          {stage.label}
        </span>
        <div className="flex items-baseline gap-2 shrink-0">
          <span className="text-sm font-bold text-gray-800 dark:text-gray-100 tabular-nums">
            {stage.count.toLocaleString()}
          </span>
          {pctOfPrev != null && (
            <span className="text-xs text-gray-400 dark:text-gray-500 tabular-nums">
              {pctOfPrev.toFixed(1)}% of prev
            </span>
          )}
        </div>
      </div>
      <FunnelProgressBar pctOfTop={pctOfTop} />
    </div>
  );
}

function FunnelWidget() {
  const rows = useMemo(() => buildFunnelRows(STAGES), []);

  return (
    <div className="bg-white dark:bg-gray-800 shadow-xs rounded-xl mb-6">
      <FunnelHeader stages={STAGES} />
      <div className="p-5 space-y-4">
        {rows.map(({ stage, pctOfTop, pctOfPrev }) => (
          <FunnelStageRow key={stage.label} stage={stage} pctOfTop={pctOfTop} pctOfPrev={pctOfPrev} />
        ))}
      </div>
    </div>
  );
}

export default FunnelWidget;
