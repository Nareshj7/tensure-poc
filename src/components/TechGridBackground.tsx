"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export default function TechGridBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);

  // Mouse tracking coordinates for the spotlight effect
  const mouseX = useMotionValue(0);
  const mouseY = useSpring(useMotionValue(0), {
    damping: 25,
    stiffness: 250,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    // Generate initial random particles on client side after mounting
    const items: Particle[] = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: Math.random() * 100, // percentage
      size: Math.random() * 6 + 2, // px
      duration: Math.random() * 20 + 15, // seconds
      delay: Math.random() * -20, // negative delay so they start at different times
    }));
    setParticles(items);
  }, []);

  useEffect(() => {
    // Track mouse position relative to window for the spotlight glow
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden bg-background">
      {/* 1. Dynamic Cursor Spotlight Glow */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_500px_at_var(--x)_var(--y),var(--color-glow),transparent_80%)]"
        style={
          {
            "--x": `${mouseX.get()}px`,
            "--y": `${mouseY.get()}px`,
          } as React.CSSProperties
        }
      />

      {/* 2. Grid Overlay */}
      <div className="absolute inset-0 h-full w-full opacity-60">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="tech-grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="var(--color-grid)"
                strokeWidth="1"
              />
              <circle cx="0" cy="0" r="1.5" fill="var(--color-accent)" className="opacity-40" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid)" />
        </svg>
      </div>

      {/* 3. Radial Background Vignette (fades out grid at edges) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,hsl(var(--background))_95%)]" />

      {/* 4. Floating Animated SVG Particles (dynamic color) */}
      <svg className="absolute inset-0 h-full w-full opacity-30">
        {particles.map((p) => (
          <motion.circle
            key={p.id}
            cx={`${p.x}%`}
            cy={`${p.y}%`}
            r={p.size}
            className="fill-accent"
            animate={{
              y: ["0vh", "-100vh"],
              x: ["0vw", `${Math.sin(p.id) * 5}vw`],
              opacity: [0, 0.7, 0.7, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}
