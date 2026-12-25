'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const spatialPinVariants = tv({
  base: 'group/pin relative z-10 inline-block cursor-pointer [perspective:1100px] focus:outline-none',
  variants: {
    variant: {
      default: '[--pin-accent:var(--primary)]',
      glass: '[--pin-accent:var(--primary)]',
      glow: '[--pin-accent:#a855f7]',
      retro: '[--pin-accent:var(--foreground)]',
      cyberpunk: '[--pin-accent:#10b981] font-mono',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const spatialPinCardVariants = tv({
  base: 'relative overflow-hidden border transition-all duration-500 ease-out [transform-style:preserve-3d] will-change-transform before:pointer-events-none before:absolute before:inset-0 before:z-0 before:opacity-0 group-hover/pin:before:opacity-100 group-focus-within/pin:before:opacity-100 before:transition-opacity before:duration-300 before:bg-[radial-gradient(280px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),var(--pin-spotlight,rgba(168,85,247,0.16)),transparent_75%)]',
  variants: {
    variant: {
      default:
        'rounded-2xl bg-card border-border text-card-foreground shadow-sm group-hover/pin:shadow-xl [--pin-spotlight:rgba(168,85,247,0.12)]',
      glass:
        'rounded-2xl bg-card/75 dark:bg-zinc-900/65 backdrop-blur-md border-border/80 text-card-foreground shadow-md group-hover/pin:border-primary/40 group-hover/pin:shadow-2xl [--pin-spotlight:rgba(255,255,255,0.18)]',
      glow:
        'rounded-2xl bg-card/90 border-primary/35 text-card-foreground shadow-[0_0_20px_rgba(168,85,247,0.14)] group-hover/pin:border-primary/65 group-hover/pin:shadow-[0_0_38px_rgba(168,85,247,0.3)] [--pin-spotlight:rgba(168,85,247,0.28)]',
      retro:
        'rounded-none border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] group-hover/pin:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:group-hover/pin:shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] [--pin-spotlight:rgba(0,0,0,0.05)]',
      cyberpunk:
        'rounded-none border border-emerald-500/60 bg-card text-card-foreground font-mono shadow-[0_0_16px_rgba(16,185,129,0.16)] group-hover/pin:border-emerald-400 group-hover/pin:shadow-[0_0_30px_rgba(16,185,129,0.32)] [--pin-spotlight:rgba(16,185,129,0.22)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const spatialPinPillVariants = tv({
  base: 'relative z-20 inline-flex items-center gap-2 px-3.5 py-1 text-xs font-semibold tracking-tight transition-all duration-300',
  variants: {
    variant: {
      default:
        'rounded-full bg-background/95 text-foreground border border-border shadow-md ring-1 ring-primary/20',
      glass:
        'rounded-full bg-background/75 dark:bg-zinc-900/80 backdrop-blur-md text-foreground border border-white/20 dark:border-white/15 shadow-lg',
      glow:
        'rounded-full bg-zinc-950/95 text-white border border-primary/60 shadow-[0_0_20px_rgba(168,85,247,0.45)]',
      retro:
        'rounded-none bg-background text-foreground border-2 border-foreground shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] uppercase tracking-wider',
      cyberpunk:
        'rounded-none bg-black/95 text-emerald-400 border border-emerald-500/70 font-mono shadow-[0_0_16px_rgba(16,185,129,0.4)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

interface SpatialPinContextValue {
  variant: NonNullable<VariantProps<typeof spatialPinVariants>['variant']>
  active?: boolean
}

const SpatialPinContext = React.createContext<
  SpatialPinContextValue | undefined
>(undefined)

function useSpatialPin() {
  const ctx = React.useContext(SpatialPinContext)
  if (!ctx) {
    throw new Error(
      'SpatialPin subcomponents must be rendered inside <SpatialPin />',
    )
  }
  return ctx
}

export interface SpatialPinBeaconProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode
  coordinate?: string
  active?: boolean
}

const SpatialPinBeacon = React.forwardRef<
  HTMLDivElement,
  SpatialPinBeaconProps
>(({ className, title, coordinate, active: activeProp, ...props }, ref) => {
  const { variant, active: ctxActive } = useSpatialPin()
  const isElevated = activeProp ?? ctxActive

  const stemAccent =
    variant === 'cyberpunk'
      ? 'from-transparent via-emerald-500/70 to-emerald-400'
      : variant === 'retro'
        ? 'from-transparent via-foreground to-foreground'
        : 'from-transparent via-primary/70 to-primary'

  const dotAccent =
    variant === 'cyberpunk'
      ? 'bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.9)]'
      : variant === 'retro'
        ? 'bg-foreground rounded-none'
        : 'bg-primary shadow-[0_0_12px_rgba(168,85,247,0.75)]'

  const ringAccent =
    variant === 'cyberpunk'
      ? 'border-emerald-400/50 bg-emerald-500/15'
      : variant === 'retro'
        ? 'border-foreground/40 bg-foreground/5 rounded-none'
        : 'border-primary/45 bg-primary/15'

  return (
    <div
      ref={ref}
      data-slot="spatial-pin-beacon"
      data-state={isElevated ? 'active' : 'idle'}
      className={cn(
        'pointer-events-none flex items-center justify-center w-full h-full transition-opacity duration-500 z-[60]',
        isElevated
          ? 'opacity-100'
          : 'opacity-0 group-hover/pin:opacity-100 group-focus-within/pin:opacity-100',
        className,
      )}
      {...props}
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Elevated floating beacon pill */}
        <div
          className={cn(
            'absolute top-2 left-1/2 -translate-x-1/2 flex flex-col items-center transition-transform duration-500',
            isElevated
              ? '-translate-y-2'
              : 'translate-y-2 group-hover/pin:-translate-y-2 group-focus-within/pin:-translate-y-2',
          )}
        >
          <div className={spatialPinPillVariants({ variant })}>
            <span
              aria-hidden="true"
              className={cn(
                'h-2 w-2 rounded-full shrink-0 animate-pulse',
                dotAccent,
              )}
            />
            <span className="whitespace-nowrap">{title}</span>
            {coordinate && (
              <span className="text-[10px] opacity-70 font-mono whitespace-nowrap">
                {coordinate}
              </span>
            )}
          </div>
          <div
            aria-hidden="true"
            className="mt-1 h-0.5 w-24 bg-gradient-to-r from-transparent via-primary/70 to-transparent"
          />
        </div>

        {/* Concentric orbital rings anchored at center surface */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 [transform:rotateX(65deg)]"
        >
          <span
            className={cn(
              'block h-24 w-24 rounded-full border animate-ping [animation-duration:2.6s]',
              ringAccent,
            )}
          />
          <span
            className={cn(
              'absolute inset-3 rounded-full border opacity-60',
              ringAccent,
            )}
          />
        </div>

        {/* Vertical laser tether connecting card surface to elevated pill */}
        <div
          aria-hidden="true"
          className={cn(
            'absolute bottom-1/2 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b transition-all duration-500',
            stemAccent,
            isElevated
              ? 'h-24'
              : 'h-12 group-hover/pin:h-24 group-focus-within/pin:h-24',
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            'absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-1/2 h-2 w-2 rounded-full',
            dotAccent,
          )}
        />
      </div>
    </div>
  )
})
SpatialPinBeacon.displayName = 'SpatialPinBeacon'

export interface SpatialPinCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  tilt?: boolean
  active?: boolean
}

const SpatialPinCard = React.forwardRef<HTMLDivElement, SpatialPinCardProps>(
  ({ className, tilt = true, active: activeProp, children, ...props }, ref) => {
    const { variant, active: ctxActive } = useSpatialPin()
    const isElevated = activeProp ?? ctxActive

    return (
      <div
        ref={ref}
        data-slot="spatial-pin-card"
        data-variant={variant}
        className={cn(
          spatialPinCardVariants({ variant }),
          tilt &&
            (isElevated
              ? '[transform:rotateX(34deg)_scale(0.9)]'
              : 'group-hover/pin:[transform:rotateX(34deg)_scale(0.9)] group-focus-within/pin:[transform:rotateX(34deg)_scale(0.9)]'),
          className,
        )}
        {...props}
      >
        <div className="relative z-10">{children}</div>
      </div>
    )
  },
)
SpatialPinCard.displayName = 'SpatialPinCard'

export interface SpatialPinProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof spatialPinVariants> {
  title: React.ReactNode
  coordinate?: string
  href?: string
  target?: string
  rel?: string
  containerClassName?: string
  tilt?: boolean
  active?: boolean
  asChild?: boolean
}

const SpatialPin = React.forwardRef<HTMLDivElement, SpatialPinProps>(
  (
    {
      children,
      title,
      coordinate,
      href,
      target,
      rel,
      className,
      containerClassName,
      variant = 'default',
      tilt = true,
      active,
      asChild = false,
      onMouseMove,
      ...props
    },
    ref,
  ) => {
    const resolvedVariant = variant ?? 'default'

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const targetEl = e.currentTarget
      const rect = targetEl.getBoundingClientRect()
      targetEl.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
      targetEl.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
      onMouseMove?.(e)
    }

    const Comp = asChild ? Slot : 'div'

    const body = (
      <div className="relative flex items-center justify-center py-6">
        <SpatialPinCard
          tilt={tilt}
          active={active}
          className={cn('p-5', className)}
        >
          {children}
        </SpatialPinCard>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <SpatialPinBeacon
            title={title}
            coordinate={coordinate}
            active={active}
          />
        </div>
      </div>
    )

    return (
      <SpatialPinContext.Provider value={{ variant: resolvedVariant, active }}>
        <Comp
          ref={ref}
          data-slot="spatial-pin"
          data-variant={resolvedVariant}
          onMouseMove={handleMouseMove}
          tabIndex={href ? undefined : 0}
          className={cn(
            spatialPinVariants({ variant: resolvedVariant }),
            containerClassName,
          )}
          {...props}
        >
          {href ? (
            <a
              href={href}
              target={target}
              rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
              className="block no-underline focus:outline-none"
            >
              {body}
            </a>
          ) : (
            body
          )}
        </Comp>
      </SpatialPinContext.Provider>
    )
  },
)
SpatialPin.displayName = 'SpatialPin'

export {
  SpatialPin,
  SpatialPinCard,
  SpatialPinBeacon,
  spatialPinVariants,
  spatialPinCardVariants,
  useSpatialPin,
}
