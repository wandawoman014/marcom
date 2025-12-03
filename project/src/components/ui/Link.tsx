import React from 'react';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
}

export const Link: React.FC<LinkProps> = ({ href, children, className = '', ...props }) => {
  // For a real app, you'd use react-router's Link component here
  // This is a simple implementation for the prototype
  return (
    <a
      href={href}
      className={`text-red-600 hover:text-red-700 hover:underline focus:outline-none focus:ring-2 focus:ring-red-500 ${className}`}
      {...props}
    >
      {children}
    </a>
  );
};