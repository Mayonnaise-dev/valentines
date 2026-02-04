import React, { useState, useRef, useEffect } from 'react';
import { Position } from '../types';

interface Props {
  children: React.ReactNode;
  onCatch: () => void;
}

export const RunawayButton: React.FC<Props> = ({ children, onCatch }) => {
  const [position, setPosition] = useState<Position | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const moveButton = () => {
    if (!buttonRef.current) return;
    
    // Get viewport dimensions
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);

    // Padding to keep it away from edges
    const padding = 100;
    
    // Calculate random position
    const newX = Math.random() * (vw - padding * 2) + padding;
    const newY = Math.random() * (vh - padding * 2) + padding;

    setPosition({ x: newX, y: newY });
    setIsHovered(true);
  };

  const handleInteraction = () => {
    moveButton();
  };

  return (
    <button
      ref={buttonRef}
      onMouseEnter={handleInteraction}
      onTouchStart={handleInteraction} // For mobile
      onClick={() => {
          // If they somehow click it
          onCatch();
          moveButton();
      }}
      style={
        position
          ? {
              position: 'fixed',
              left: position.x,
              top: position.y,
              transform: 'translate(-50%, -50%)',
              transition: 'all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              zIndex: 50,
            }
          : {}
      }
      className="bg-white text-pastel-pink border-4 border-pastel-pink px-8 py-3 rounded-full text-xl font-bold hover:bg-red-100 shadow-lg cursor-pointer transition-colors"
    >
      {children}
    </button>
  );
};