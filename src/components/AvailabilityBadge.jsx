import React from 'react';

/**
 * AvailabilityBadge component to display room availability status with proper color coding.
 * @param {Object} props
 * @param {'Available'|'Occupied'|'Reserved'} props.status - Room availability status
 * @param {string} [props.className] - Additional styles
 */
export default function AvailabilityBadge({ status, className = '' }) {
  const isAvailable = status === 'Available';
  
  const colors = isAvailable
    ? 'bg-emerald-50 text-emerald-700 border-emerald-300/50'
    : 'bg-neutral-50 text-neutral-400 border-neutral-200/60';

  const label = isAvailable ? 'Available' : 'Not Available';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${colors} ${className}`}>
      {label}
    </span>
  );
}
