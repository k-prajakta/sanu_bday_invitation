"use client";

import React from "react";

interface SpiderManPoseProps {
  className?: string;
}

/**
 * Scene 2: Spider-Man hanging upside down from an animated web line,
 * looking toward the visitor with expressive comic eyes and playful hand gesture.
 */
export function SpiderManHanging({ className = "" }: SpiderManPoseProps) {
  return (
    <svg
      viewBox="0 0 260 360"
      fill="none"
      aria-label="Spider-Man hanging upside down"
      className={`select-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] ${className}`}
    >
      {/* Web line from top */}
      <line
        x1="130"
        y1="0"
        x2="130"
        y2="92"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="130"
        y1="0"
        x2="130"
        y2="92"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Legs gripping the web at top */}
      <path
        d="M126 88 C104 98, 92 124, 108 148 L128 154 L132 106 Z"
        fill="#1046A3"
        stroke="#09090B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M134 88 C156 98, 168 124, 152 148 L132 154 L128 106 Z"
        fill="#1046A3"
        stroke="#09090B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Red boots */}
      <path
        d="M124 84 C114 82, 106 94, 114 106 L128 104 Z"
        fill="#E62429"
        stroke="#09090B"
        strokeWidth="3.5"
      />
      <path
        d="M136 84 C146 82, 154 94, 146 106 L132 104 Z"
        fill="#E62429"
        stroke="#09090B"
        strokeWidth="3.5"
      />

      {/* Torso (inverted) */}
      <path
        d="M100 148 L160 148 L152 222 C152 232, 108 232, 108 222 Z"
        fill="#E62429"
        stroke="#09090B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Blue side panels */}
      <path
        d="M102 152 L114 154 L115 216 L108 218 Z"
        fill="#1046A3"
        stroke="#09090B"
        strokeWidth="3"
      />
      <path
        d="M158 152 L146 154 L145 216 L152 218 Z"
        fill="#1046A3"
        stroke="#09090B"
        strokeWidth="3"
      />
      {/* Chest Spider Emblem */}
      <ellipse cx="130" cy="186" rx="7" ry="10" fill="#09090B" />
      <path
        d="M124 182 L115 170 M124 186 L114 186 M125 190 L116 202 M136 182 L145 170 M136 186 L146 186 M135 190 L144 202"
        stroke="#09090B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Left Arm waving / playful salute */}
      <path
        d="M104 205 C76 210, 56 186, 52 162 C49 152, 62 146, 68 156 C74 176, 86 188, 108 186 Z"
        fill="#1046A3"
        stroke="#09090B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Red Glove */}
      <circle
        cx="58"
        cy="154"
        r="12"
        fill="#E62429"
        stroke="#09090B"
        strokeWidth="3.5"
      />

      {/* Right Arm web-shooter gesture down */}
      <path
        d="M156 205 C182 214, 198 238, 192 262 C189 272, 174 270, 176 258 C179 242, 172 228, 152 222 Z"
        fill="#1046A3"
        stroke="#09090B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle
        cx="183"
        cy="264"
        r="11"
        fill="#E62429"
        stroke="#09090B"
        strokeWidth="3.5"
      />

      {/* Upside-down Head */}
      <g className="spidey-head">
        <ellipse
          cx="130"
          cy="262"
          rx="32"
          ry="37"
          fill="#E62429"
          stroke="#09090B"
          strokeWidth="4.5"
        />
        {/* Mask web lines */}
        <path
          d="M130 226 L130 298 M102 252 Q130 264 158 252 M100 270 Q130 280 160 270 M112 232 L148 292 M148 232 L112 292"
          stroke="rgba(9,9,11,0.55)"
          strokeWidth="1.6"
          fill="none"
        />
        {/* Expressive Comic Eyes (upside down relative to body, looking at viewer!) */}
        <path
          d="M105 256 C108 242, 122 246, 125 262 C118 268, 108 266, 105 256 Z"
          fill="#FFFFFF"
          stroke="#09090B"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M155 256 C152 242, 138 246, 135 262 C142 268, 152 266, 155 256 Z"
          fill="#FFFFFF"
          stroke="#09090B"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/**
 * Dynamic mid-air swinging Spider-Man SVG for Scene 4, Scene 6, and transitions.
 */
export function SpiderManSwinging({ className = "" }: SpiderManPoseProps) {
  return (
    <svg
      viewBox="0 0 280 240"
      fill="none"
      aria-label="Spider-Man swinging on a web"
      className={`select-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] ${className}`}
    >
      {/* Diagonal web line */}
      <line
        x1="245"
        y1="10"
        x2="178"
        y2="88"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Back leg bent */}
      <path
        d="M110 132 L68 158 L46 134 C40 128, 52 118, 60 124 L74 138 L104 118 Z"
        fill="#1046A3"
        stroke="#09090B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="128" r="10" fill="#E62429" stroke="#09090B" strokeWidth="3.5" />

      {/* Front leg tucked */}
      <path
        d="M118 140 L94 186 L122 198 C130 200, 134 186, 124 182 L112 176 L132 146 Z"
        fill="#1046A3"
        stroke="#09090B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="126" cy="190" r="10" fill="#E62429" stroke="#09090B" strokeWidth="3.5" />

      {/* Torso */}
      <path
        d="M104 118 C118 96, 152 94, 168 112 L152 148 C136 154, 114 148, 104 118 Z"
        fill="#E62429"
        stroke="#09090B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Spider emblem */}
      <ellipse cx="142" cy="122" rx="6" ry="8" fill="#09090B" transform="rotate(24 142 122)" />

      {/* Reaching arm gripping web */}
      <path
        d="M158 104 L182 82 C188 76, 196 86, 190 92 L168 114 Z"
        fill="#E62429"
        stroke="#09090B"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Trailing web-shooting arm */}
      <path
        d="M120 112 L78 96 C70 92, 66 104, 74 108 L112 124 Z"
        fill="#1046A3"
        stroke="#09090B"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="100" r="9" fill="#E62429" stroke="#09090B" strokeWidth="3" />

      {/* Head */}
      <circle
        cx="166"
        cy="96"
        r="24"
        fill="#E62429"
        stroke="#09090B"
        strokeWidth="4"
      />
      {/* Eyes */}
      <path
        d="M156 90 C162 84, 172 88, 170 98 C164 100, 157 96, 156 90 Z"
        fill="#FFFFFF"
        stroke="#09090B"
        strokeWidth="3.2"
      />
      <path
        d="M174 88 C180 82, 188 86, 186 96 C180 98, 174 94, 174 88 Z"
        fill="#FFFFFF"
        stroke="#09090B"
        strokeWidth="3.2"
      />
    </svg>
  );
}

/**
 * Small Spider-Man silhouette for Scene 1 envelope opening.
 */
export function SpiderManSilhouette({ className = "" }: SpiderManPoseProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      <line x1="60" y1="0" x2="60" y2="34" stroke="rgba(255,255,255,0.8)" strokeWidth="2.5" />
      <g fill="#09090B" stroke="#E62429" strokeWidth="1.5">
        <circle cx="60" cy="78" r="14" />
        <path d="M46 50 L74 50 L68 70 L52 70 Z" />
        <path d="M52 50 L44 34 L58 34 L58 50 Z" />
        <path d="M68 50 L76 34 L62 34 L62 50 Z" />
        <path d="M48 64 L30 76 L34 84 L52 72 Z" />
        <path d="M72 64 L90 76 L86 84 L68 72 Z" />
      </g>
      {/* Glowing white eyes */}
      <path d="M50 76 L57 74 L56 81 Z" fill="#FFFFFF" />
      <path d="M70 76 L63 74 L64 81 Z" fill="#FFFFFF" />
    </svg>
  );
}
