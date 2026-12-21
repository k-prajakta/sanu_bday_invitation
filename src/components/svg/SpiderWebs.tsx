"use client";

import React from "react";

interface CornerWebProps {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
  opacity?: number;
}

export function CornerSpiderWeb({
  position,
  className = "",
  opacity = 0.35,
}: CornerWebProps) {
  const rotationMap = {
    "top-left": "rotate(0deg)",
    "top-right": "rotate(90deg)",
    "bottom-right": "rotate(180deg)",
    "bottom-left": "rotate(270deg)",
  };

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        transform: rotationMap[position],
        opacity,
      }}
    >
      {/* Radial spokes from corner (0,0) */}
      <g stroke="rgba(255,255,255,0.85)" strokeWidth="1.6" strokeLinecap="round">
        <line x1="0" y1="0" x2="215" y2="12" />
        <line x1="0" y1="0" x2="195" y2="68" />
        <line x1="0" y1="0" x2="155" y2="155" />
        <line x1="0" y1="0" x2="68" y2="195" />
        <line x1="0" y1="0" x2="12" y2="215" />
      </g>
      {/* Concentric web arcs */}
      <g stroke="rgba(255,255,255,0.75)" strokeWidth="1.3" fill="none">
        <path d="M 48 3 Q 42 22 36 36 Q 22 42 3 48" />
        <path d="M 92 6 Q 80 42 66 66 Q 42 80 6 92" />
        <path d="M 138 9 Q 120 64 98 98 Q 64 120 9 138" />
        <path d="M 185 11 Q 160 88 130 130 Q 88 160 11 185" />
      </g>
    </svg>
  );
}

export function RadialWebOverlay({
  className = "",
  strokeColor = "rgba(255,255,255,0.22)",
}: {
  className?: string;
  strokeColor?: string;
}) {
  const spokes = Array.from({ length: 12 }, (_, i) => i * 30);
  const rings = [48, 95, 148, 205];

  return (
    <svg
      viewBox="-220 -220 440 440"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {spokes.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x2 = Math.cos(rad) * 215;
        const y2 = Math.sin(rad) * 215;
        return (
          <line
            key={deg}
            x1={0}
            y1={0}
            x2={x2}
            y2={y2}
            stroke={strokeColor}
            strokeWidth="1.5"
          />
        );
      })}
      {rings.map((r) => {
        const d = spokes
          .map((deg, idx) => {
            const nextDeg = spokes[(idx + 1) % spokes.length];
            const r1 = (deg * Math.PI) / 180;
            const r2 = (nextDeg * Math.PI) / 180;
            const mid = ((deg + 15) * Math.PI) / 180;
            const x1 = Math.cos(r1) * r;
            const y1 = Math.sin(r1) * r;
            const x2 = Math.cos(r2) * r;
            const y2 = Math.sin(r2) * r;
            const cx = Math.cos(mid) * (r * 0.86);
            const cy = Math.sin(mid) * (r * 0.86);
            return `${idx === 0 ? `M ${x1.toFixed(1)} ${y1.toFixed(1)}` : ""} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          })
          .join(" ");
        return (
          <path
            key={r}
            d={d}
            stroke={strokeColor}
            strokeWidth="1.3"
            fill="none"
          />
        );
      })}
    </svg>
  );
}

export function ComicBurst({
  className = "",
  color = "#FFD700",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 300 300"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <polygon
        points="150,8 175,92 252,38 205,112 292,126 214,162 278,225 194,205 205,290 150,222 95,290 106,205 22,225 86,162 8,126 95,112 48,38 125,92"
        fill={color}
        stroke="#000000"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
