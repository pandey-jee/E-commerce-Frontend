import React from 'react';
import clsx from 'clsx';

const LoadingSpinner = ({ 
  size = 'md', 
  color = 'teal', 
  className = '',
  fullScreen = false,
  text = '',
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const colorClasses = {
    teal: 'border-teal-500',
    white: 'border-white',
    gray: 'border-gray-500',
  };

  const spinner = (
    <div
      className={clsx(
        'animate-spin rounded-full border-2 border-solid border-current border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]',
        sizeClasses[size],
        colorClasses[color],
        className
      )}
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm">
        {spinner}
        {text && (
          <p className="mt-4 text-white text-sm font-medium">{text}</p>
        )}
      </div>
    );
  }

  if (text) {
    return (
      <div className="flex flex-col items-center justify-center space-y-2">
        {spinner}
        <p className="text-sm text-gray-600 dark:text-gray-400">{text}</p>
      </div>
    );
  }

  return spinner;
};

export default LoadingSpinner;