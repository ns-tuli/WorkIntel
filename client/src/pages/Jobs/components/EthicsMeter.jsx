import React from 'react';

const EthicsMeter = ({ score, color }) => {
  const colors = {
    green: {
      bg: 'bg-green-50',
      ring: 'ring-green-200',
      icon: 'text-green-600',
      text: 'text-green-800',
      bar: 'bg-green-200',
      fill: 'bg-green-500'
    },
    yellow: {
      bg: 'bg-yellow-50',
      ring: 'ring-yellow-200',
      icon: 'text-yellow-600',
      text: 'text-yellow-800',
      bar: 'bg-yellow-200',
      fill: 'bg-yellow-500'
    }
  };

  const ethicsColors = colors[color];
  const icon = color === 'green' ? '✓' : '⚠';

  return (
    <div className={`mt-4 flex items-center gap-2 rounded-lg ${ethicsColors.bg} p-3 ring-1 ${ethicsColors.ring}`}>
      <span className={`text-xl ${ethicsColors.icon}`}>
        {icon}
      </span>
      <div className="flex-1">
        <div className="flex items-center justify-between text-xs">
          <span className={`font-medium ${ethicsColors.text}`}>
            AI Ethics Meter
          </span>
          <span className={`font-bold ${ethicsColors.text}`}>
            {score}%
          </span>
        </div>
        <div className={`mt-1 h-1.5 w-full rounded-full ${ethicsColors.bar}`}>
          <div
            className={`h-1.5 rounded-full ${ethicsColors.fill}`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default EthicsMeter;