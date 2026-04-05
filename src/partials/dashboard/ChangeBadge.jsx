import React from 'react';

function ChangeBadge({ change }) {
  const isPositive = change >= 0;
  return (
    <div
      className={`inline-flex items-center gap-0.5 text-sm font-medium px-1.5 rounded-full ${
        isPositive ? 'text-green-700 bg-green-500/20' : 'text-red-700 bg-red-500/20'
      }`}
    >
      <svg
        className={`fill-current ${isPositive ? '' : 'rotate-180'}`}
        width="10"
        height="10"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M5 0l5 10H0z" />
      </svg>
      {isPositive ? '+' : ''}
      {change}%
    </div>
  );
}

export default ChangeBadge;
