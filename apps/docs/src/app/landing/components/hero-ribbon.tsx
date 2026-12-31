'use client'

import React from 'react'

export function HeroRibbon() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#050505] select-none"
    >
      {/* Flowing Iridescent Liquid-Glass Ribbon */}
      <img
        src="/images/hero-ribbon.jpg"
        alt=""
        decoding="async"
        fetchPriority="high"
        className="animate-hero-ribbon h-full w-full object-cover object-center opacity-95"
      />

      {/* Subtle center readability scrim so headline & CTA remain crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 36% at 50% 48%, rgba(5, 5, 5, 0.56) 0%, rgba(5, 5, 5, 0.12) 65%, rgba(5, 5, 5, 0) 100%)',
        }}
      />

      {/* Soft bottom fade into page surface */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
    </div>
  )
}
