import React from 'react'
import { cn } from '../lib/utils'

export interface VibeuijsLogoProps {
  /** 'header' = ~32px symbol, 'footer' = ~40px symbol, 'symbol' = standalone icon */
  size?: 'header' | 'footer' | 'symbol'
  /** Kept for backwards compatibility */
  variant?: 'horizontal' | 'compact' | 'symbol'
  monochrome?: boolean
  className?: string
  symbolClassName?: string
  wordmarkClassName?: string
}

export function VibeuijsSymbol({
  monochrome = false,
  className,
}: {
  monochrome?: boolean
  className?: string
}) {
  const gradId = React.useId()

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      {!monochrome && (
        <defs>
          <linearGradient
            id={gradId}
            x1="164"
            y1="24"
            x2="236"
            y2="122"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      )}
      <rect
        x="20"
        y="24"
        width="124"
        height="60"
        rx="30"
        className="fill-foreground dark:fill-white"
      />
      <rect
        x="20"
        y="102"
        width="88"
        height="130"
        rx="22"
        className="fill-foreground dark:fill-white"
      />
      <rect
        x="126"
        y="140"
        width="110"
        height="92"
        rx="22"
        className="fill-foreground dark:fill-white"
      />
      <rect
        x="164"
        y="24"
        width="72"
        height="98"
        rx="36"
        className={monochrome ? 'fill-foreground dark:fill-white' : undefined}
        fill={monochrome ? undefined : `url(#${gradId})`}
      />
    </svg>
  )
}

export function VibeuijsLogo({
  size,
  variant = 'horizontal',
  monochrome = false,
  className,
  symbolClassName,
  wordmarkClassName,
}: VibeuijsLogoProps) {
  const resolvedSize =
    size ??
    (variant === 'symbol'
      ? 'symbol'
      : variant === 'compact'
        ? 'header'
        : 'footer')

  if (resolvedSize === 'symbol') {
    return (
      <span
        data-slot="brand-mark"
        className={cn('inline-flex items-center justify-center', className)}
      >
        <VibeuijsSymbol
          monochrome={monochrome}
          className={cn('size-8', symbolClassName)}
        />
      </span>
    )
  }

  const isFooter = resolvedSize === 'footer'

  return (
    <span
      data-slot="brand-mark"
      className={cn(
        'inline-flex items-center select-none',
        isFooter ? 'gap-3.5' : 'gap-2.5',
        className,
      )}
    >
      <VibeuijsSymbol
        monochrome={monochrome}
        className={cn(isFooter ? 'size-10' : 'size-8', symbolClassName)}
      />
      <span
        className={cn(
          'font-sans font-bold tracking-[-0.03em] text-foreground dark:text-white leading-none',
          isFooter ? 'text-[22px]' : 'text-[17px]',
          wordmarkClassName,
        )}
      >
        Vibeuijs
      </span>
    </span>
  )
}
