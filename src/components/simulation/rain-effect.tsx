
"use client";

import React, { useRef, useEffect } from 'react';

interface RainEffectProps {
  isRaining: boolean;
}

const RainEffect: React.FC<RainEffectProps> = ({ isRaining }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let drops: { x: number; y: number; length: number; speed: number; opacity: number }[] = [];

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      
      drops = [];
      const numDrops = Math.floor((canvas.width * canvas.height) / 8000); // Density
      for (let i = 0; i < numDrops; i++) {
        drops.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          length: Math.random() * 20 + 10,
          speed: Math.random() * 4 + 2,
          opacity: Math.random() * 0.3 + 0.2
        });
      }
    };

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(174,194,224,0.5)';
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';

      drops.forEach(drop => {
        ctx.globalAlpha = drop.opacity;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x, drop.y + drop.length);
        ctx.stroke();

        drop.y += drop.speed;

        if (drop.y > canvas.height) {
          drop.y = 0 - drop.length;
          drop.x = Math.random() * canvas.width;
        }
      });

      animationFrameId.current = requestAnimationFrame(draw);
    };

    const start = () => {
      resizeCanvas();
      draw();
      canvas.classList.add('active');
    };

    const stop = () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.classList.remove('active');
    };

    if (isRaining) {
      start();
    } else {
      stop();
    }
    
    window.addEventListener('resize', resizeCanvas);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      window.removeEventListener('resize', resizeCanvas);
    };

  }, [isRaining]);

  return <canvas ref={canvasRef} id="rain-canvas"></canvas>;
};

export default RainEffect;
