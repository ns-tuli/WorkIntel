import React from 'react';
import { AlertTriangle, AlertCircle } from 'lucide-react';

const AlertCard = ({ type, title, message }) => {
  const styles = {
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: 'text-yellow-600',
      IconComponent: AlertTriangle,
    },
    danger: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: 'text-red-600',
      IconComponent: AlertCircle,
    },
  };

  const style = styles[type] || styles.warning;
  const Icon = style.IconComponent;

  return (
    <div className={`${style.bg} ${style.border} border rounded-lg p-4 flex items-start space-x-3`}>
      <Icon className={`${style.icon} flex-shrink-0 mt-0.5`} size={20} />
      <div>
        <h4 className="font-semibold text-gray-900 text-sm mb-1">{title}</h4>
        <p className="text-gray-700 text-sm">{message}</p>
      </div>
    </div>
  );
};

const PredictiveAlerts = ({ alerts }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Predictive Alerts</h3>
      <div className="space-y-3">
        {alerts.map((alert, index) => (
          <AlertCard 
            key={index}
            type={alert.type}
            title={alert.title}
            message={alert.message}
          />
        ))}
      </div>
    </div>
  );
};

export default PredictiveAlerts;