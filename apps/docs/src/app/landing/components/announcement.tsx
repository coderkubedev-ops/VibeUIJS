'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function Announcement() {
  return (
    <Link
      href="/docs/introduction"
      className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#D4D4D8] backdrop-blur-md hover:border-violet-400/40 hover:bg-white/[0.07] hover:text-white transition-all duration-200 max-w-[92vw]"
    >
      <span
        className="size-1.5 rounded-full bg-violet-400 shrink-0"
        aria-hidden="true"
      />
      <span className="truncate">
        Introducing VibeUIJS – 130+ Components &amp; Blocks
      </span>
      <ArrowRight className="size-3.5 shrink-0 text-[#A1A1AA] group-hover:translate-x-0.5 group-hover:text-violet-300 transition-all duration-200" />
    </Link>
  )
}
