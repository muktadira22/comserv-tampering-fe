import React from 'react';

interface TypographyProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'small';
  children: React.ReactNode;
  className?: string;
}

export const Typography: React.FC<TypographyProps> = ({ 
  variant = 'body', 
  children, 
  className = '' 
}) => {
  const styles = {
    h1: 'text-4xl font-extrabold text-gray-900 tracking-tight',
    h2: 'text-2xl font-bold text-gray-800',
    h3: 'text-lg font-semibold text-gray-700',
    body: 'text-base text-gray-600 leading-relaxed',
    small: 'text-sm text-gray-500',
  };

  const Component = variant.startsWith('h') ? (variant as keyof JSX.IntrinsicElements) : 'p';

  return (
    <Component className={`${styles[variant]} ${className}`}>
      {children}
    </Component>
  );
};
