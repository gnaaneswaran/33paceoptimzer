"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function F1Car() {
  const [transform, setTransform] = useState("translateY(0px) rotate(0deg)");
  const [isMotionReduced, setIsMotionReduced] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsMotionReduced(mediaQuery.matches);

    const handleMotionChange = () => setIsMotionReduced(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleMotionChange);

    const handleScroll = () => {
      if (!mediaQuery.matches) {
        const scrollY = window.scrollY;
        const viewHeight = window.innerHeight;
        // Animate only when hero is in view
        if (scrollY < viewHeight) {
          const translateY = Math.max(-30, Math.min(30, scrollY * 0.1));
          const rotate = Math.max(-2, Math.min(2, scrollY * -0.01));
          setTransform(`translateY(${translateY}px) rotate(${rotate}deg)`);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div
      className="transition-transform duration-300 ease-out will-change-transform"
      style={{ transform: isMotionReduced ? "none" : transform }}
    >
      <Image
        src="/f1-car.svg"
        alt="Formula 1 car illustration"
        width={500}
        height={500}
        priority
        className="drop-shadow-2xl"
      />
    </div>
  );
}
