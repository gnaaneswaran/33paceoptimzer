"use client";

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

// The "native" resolution of the dashboard layout
const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;

const FitToScreenLayout = ({ children }: { children: React.ReactNode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current.parentElement || document.documentElement;
        const scaleX = clientWidth / DESIGN_WIDTH;
        const scaleY = clientHeight / DESIGN_HEIGHT;
        const newScale = Math.min(scaleX, scaleY);
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center w-full h-full"
    >
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: `${DESIGN_WIDTH}px`,
          height: `${DESIGN_HEIGHT}px`,
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: 'center center',
          transition: 'transform 0.2s ease-out',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default FitToScreenLayout;
