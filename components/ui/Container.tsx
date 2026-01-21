import React from 'react';
import './Container.css';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export const Container: React.FC<ContainerProps> = ({ 
  children, 
  className = '', 
  size = 'xl' 
}) => {
  // Bootstrap container pattern - EXACT copy from ANSARTECHNOLOGIES
  const sizeClasses = {
    sm: 'max-w-[540px]',
    md: 'max-w-[720px]',
    lg: 'max-w-[960px]',
    xl: 'max-w-[1140px]',
    full: 'w-full',
  };

  return (
    <div className={`w-full ${sizeClasses[size]} mx-auto px-[15px] ${className}`}>
      {children}
    </div>
  );
};

