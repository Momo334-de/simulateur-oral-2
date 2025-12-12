import React from 'react';

export const LoadingSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`animate-pulse bg-gray-300 rounded ${className}`} />
  );
};

export const CardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-300" />
      <div className="p-5">
        <div className="h-6 bg-gray-300 rounded mb-2" />
        <div className="h-4 bg-gray-200 rounded mb-4" />
        <div className="flex space-x-4 mb-4">
          <div className="h-4 bg-gray-200 rounded w-20" />
          <div className="h-4 bg-gray-200 rounded w-16" />
        </div>
        <div className="h-10 bg-gray-300 rounded" />
      </div>
    </div>
  );
};
