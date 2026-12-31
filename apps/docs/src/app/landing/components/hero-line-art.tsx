'use client'

import React from 'react'

export function HeroLineArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle radial lighting behind the main headline */}
      <div
        className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 h-[520px] w-[860px] rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.14) 0%, rgba(59, 130, 246, 0.07) 38%, rgba(8, 8, 8, 0) 72%)',
        }}
      />

      {/* Secondary soft ambient upper light */}
      <div
        className="animate-hero-float absolute left-1/2 top-[18%] -translate-x-1/2 h-[320px] w-[620px] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(96, 165, 250, 0.08) 0%, rgba(139, 92, 246, 0.04) 45%, rgba(8, 8, 8, 0) 75%)',
        }}
      />

      {/* Blurred ambient ribbon layer (very low opacity for depth, no thick neon) */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full blur-[16px] opacity-25"
      >
        <defs>
          <linearGradient id="hero-ambient-a" x1="0%" y1="30%" x2="100%" y2="70%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
            <stop offset="30%" stopColor="#8B5CF6" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#60A5FA" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-120 460 C 220 340, 440 560, 760 390 C 1060 230, 1260 390, 1560 260"
          stroke="url(#hero-ambient-a)"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M-120 260 C 260 390, 520 180, 860 330 C 1140 450, 1320 260, 1560 360"
          stroke="url(#hero-ambient-a)"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Crisp fine gradient line art */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="hero-line-violet" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
            <stop offset="22%" stopColor="#8B5CF6" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.45" />
            <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="hero-line-blue" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
            <stop offset="25%" stopColor="#60A5FA" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.4" />
            <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="hero-line-white" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#A78BFA" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Primary sweeping curves */}
        <path
          d="M-120 470 C 200 330, 440 565, 760 390 C 1060 225, 1260 385, 1560 250"
          stroke="url(#hero-line-violet)"
          strokeWidth="1.2"
          strokeDasharray="16 8"
          className="animate-hero-line"
          opacity="0.58"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M-120 492 C 210 355, 455 585, 775 412 C 1075 248, 1275 405, 1560 278"
          stroke="url(#hero-line-blue)"
          strokeWidth="0.9"
          strokeDasharray="24 12"
          className="animate-hero-line-reverse"
          opacity="0.34"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M-120 518 C 230 385, 470 605, 795 438 C 1090 275, 1290 425, 1560 308"
          stroke="url(#hero-line-white)"
          strokeWidth="0.75"
          opacity="0.2"
          vectorEffect="non-scaling-stroke"
        />

        {/* Upper counter-flowing curves */}
        <path
          d="M-120 250 C 260 395, 520 175, 860 325 C 1140 448, 1320 255, 1560 365"
          stroke="url(#hero-line-blue)"
          strokeWidth="1.15"
          strokeDasharray="20 10"
          className="animate-hero-line-reverse"
          opacity="0.48"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M-120 226 C 250 368, 510 152, 850 300 C 1130 422, 1315 232, 1560 338"
          stroke="url(#hero-line-violet)"
          strokeWidth="0.85"
          strokeDasharray="14 10"
          className="animate-hero-line"
          opacity="0.28"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M-120 202 C 240 342, 495 130, 840 278 C 1120 398, 1308 210, 1560 314"
          stroke="url(#hero-line-white)"
          strokeWidth="0.75"
          opacity="0.16"
          vectorEffect="non-scaling-stroke"
        />

        {/* Subtle horizon harmonic */}
        <path
          d="M-80 610 C 320 530, 620 650, 960 560 C 1180 502, 1360 570, 1540 520"
          stroke="url(#hero-line-white)"
          strokeWidth="0.8"
          opacity="0.18"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Bottom fade into page surface */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808] to-transparent" />
    </div>
  )
}

