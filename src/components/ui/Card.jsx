import React from 'react';

// Card Component
const Card = ({ 
  children, 
  className = '', 
  padding = 'p-6',
  shadow = 'shadow-md',
  hover = false,
  ...props 
}) => {
  const hoverEffect = hover ? 'hover:shadow-lg hover:-translate-y-1 transition-all duration-200' : '';
  return (
    <div 
      className={`bg-white rounded-lg ${shadow} ${padding} ${hoverEffect} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;