import React from 'react';

interface Props {
  className?: string;
  color?: string;
}

export const Bunny: React.FC<Props> = ({ className = "", color = "#FFB7B2" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={`w-full h-full ${className}`}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ears */}
      <path d="M25 10 C20 0, 10 10, 15 35" stroke={color} strokeWidth="6" strokeLinecap="round" fill={color} />
      <path d="M75 10 C80 0, 90 10, 85 35" stroke={color} strokeWidth="6" strokeLinecap="round" fill={color} />
      
      {/* Head */}
      <circle cx="50" cy="55" r="30" fill="white" stroke={color} strokeWidth="4" />
      
      {/* Eyes */}
      <circle cx="40" cy="50" r="3" fill="#333" />
      <circle cx="60" cy="50" r="3" fill="#333" />
      
      {/* Nose */}
      <path d="M48 60 L52 60 L50 63 Z" fill="#FF8080" />
      
      {/* Whiskers */}
      <path d="M30 60 L15 58" stroke="#333" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 62 L15 65" stroke="#333" strokeWidth="2" strokeLinecap="round" />
      <path d="M70 60 L85 58" stroke="#333" strokeWidth="2" strokeLinecap="round" />
      <path d="M70 62 L85 65" stroke="#333" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};