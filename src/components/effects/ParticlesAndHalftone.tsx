"use client";

import React from "react";

interface ParticleConfig {
  id: number;
  left: string;
  top: string;
  size: number;
  color: string;
  delay: string;
  duration: string;
}

const PARTICLES: ParticleConfig[] = [
  { id: 1, left: "8%", top: "18%", size: 6, color: "#FFD700", delay: "0s", duration: "4.2s" },
  { id: 2, left: "18%", top: "72%", size: 4, color: "#FFFFFF", delay: "0.8s", duration: "5.1s" },
  { id: 3, left: "28%", top: "35%", size: 5, color: "#60A5FA", delay: "1.4s", duration: "4.6s" },
  { id: 4, left: "42%", top: "82%", size: 7, color: "#FFD700", delay: "0.3s", duration: "5.5s" },
  { id: 5, left: "58%", top: "22%", size: 5, color: "#F87171", delay: "1.9s", duration: "4.4s" },
  { id: 6, left: "72%", top: "64%", size: 6, color: "#FFD700", delay: "0.6s", duration: "4.9s" },
  { id: 7, left: "84%", top: "28%", size: 4, color: "#FFFFFF", delay: "1.1s", duration: "5.3s" },
  { id: 8, left: "91%", top: "78%", size: 6, color: "#60A5FA", delay: "2.2s", duration: "4.1s" },
  { id: 9, left: "14%", top: "48%", size: 5, color: "#FFD700", delay: "1.6s", duration: "5.8s" },
  { id: 10, left: "66%", top: "86%", size: 4, color: "#F87171", delay: "0.9s", duration: "4.7s" },
];

export function FloatingParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full opacity-75 animate-float-slow"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2.5}px ${p.color}`,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

export function ComicHalftoneOverlay({ opacity = 0.25 }: { opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-halftone"
      style={{ opacity }}
    />
  );
}
