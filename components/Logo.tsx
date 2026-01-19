
import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => {
  return (
    <div className={`${className} flex items-center justify-center`}>
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_8px_rgba(249,115,22,0.4)]"
      >
        {/* Representação fiel da chama enviada pelo usuário */}
        <path 
          d="M50 95C70 95 85 78 85 58C85 45 78 35 70 25C65 20 60 10 50 5C40 10 35 20 30 25C22 35 15 45 15 58C15 78 30 95 50 95Z" 
          fill="#F97316" 
        />
        <path 
          d="M50 95C60 95 70 85 70 70C70 60 65 55 60 48C55 42 50 35 50 35C50 35 45 42 40 48C35 55 30 60 30 70C30 85 40 95 50 95Z" 
          fill="#FB923C" 
          opacity="0.8"
        />
        <rect x="40" y="90" width="20" height="4" rx="2" fill="#92400E" opacity="0.6" />
      </svg>
    </div>
  );
};
