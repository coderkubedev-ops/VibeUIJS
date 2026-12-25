'use client'

import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const isometricMarqueeVariants = tv({
  base: 'relative w-full overflow-hidden select-none transition-colors duration-300',
  variants: {
    variant: {
      default: 'bg-background/95 text-foreground',
      glass:
        'rounded-2xl bg-card/55 dark:bg-zinc-900/55 backdrop-blur-md text-foreground shadow-lg',
      glow:
        'rounded-2xl bg-background text-foreground shadow-[0_0_28px_rgba(168,85,247,0.18)]',
      retro:
        'rounded-none border-2 border-foreground bg-background text-foreground shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] dark:shadow-[5px_5px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/60 bg-black text-emerald-400 font-mono shadow-[0_0_22px_rgba(16,185,129,0.2)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const isometricMarqueeTileVariants = tv({
  base: 'group/tile relative overflow-hidden border transition-all duration-300 hover:-translate-y-2 hover:z-20',
  variants: {
    variant: {
      default:
        'rounded-xl bg-card border-border text-card-foreground shadow-sm hover:shadow-xl hover:border-foreground/20',
      glass:
        'rounded-xl bg-card/75 dark:bg-zinc-900/70 backdrop-blur-md border-white/20 dark:border-white/10 text-card-foreground shadow-md hover:border-primary/45',
      glow:
        'rounded-xl bg-card/90 border-primary/30 text-card-foreground shadow-[0_0_16px_rgba(168,85,247,0.12)] hover:border-primary/65 hover:shadow-[0_0_28px_rgba(168,85,247,0.3)]',
      retro:
        'rounded-none border-2 border-foreground bg-background text-foreground shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/50 bg-zinc-950/90 text-emerald-300 font-mono shadow-[0_0_14px_rgba(16,185,129,0.16)] hover:border-emerald-400',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

type MarqueeVariant = NonNullable<
  VariantProps<typeof isometricMarqueeVariants>['variant']
>

const IsometricMarqueeContext = React.createContext<{
  variant: MarqueeVariant
}>({ variant: 'default' })

function useIsometricMarquee() {
  return React.useContext(IsometricMarqueeContext)
}

export interface IsometricMarqueeItem {
  id?: string
  src?: string
  alt?: string
  title?: string
  badge?: string
  content?: React.ReactNode
}

export interface IsometricMarqueeTileProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof isometricMarqueeTileVariants> {
  src?: string
  alt?: string
  title?: string
  badge?: string
}

const IsometricMarqueeTile = React.forwardRef<
  HTMLDivElement,
  IsometricMarqueeTileProps
>(
  (
    { className, variant: variantProp, src, alt, title, badge, children, ...props },
    ref,
  ) => {
    const ctx = useIsometricMarquee()
    const variant = variantProp ?? ctx.variant

    return (
      <div
        ref={ref}
        data-slot="isometric-marquee-tile"
        data-variant={variant}
        className={cn(isometricMarqueeTileVariants({ variant }), className)}
        {...props}
      >
        {src && (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/40">
            <img
              src={src}
              alt={alt ?? title ?? 'VibeUIJS Showcase'}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover/tile:scale-105"
            />
          </div>
        )}
        {(title || badge || children) && (
          <div className="p-3 text-left space-y-1">
            {badge && (
              <span className="inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                {badge}
              </span>
            )}
            {title && (
              <div className="text-xs font-bold tracking-tight truncate">
                {title}
              </div>
            )}
            {children}
          </div>
        )}
      </div>
    )
  },
)
IsometricMarqueeTile.displayName = 'IsometricMarqueeTile'

export interface IsometricMarqueeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof isometricMarqueeVariants> {
  items?: IsometricMarqueeItem[]
  columns?: number
  speed?: number
  pauseOnHover?: boolean
  fade?: boolean
  tiltAngle?: number
  skewAngle?: number
  interactive?: boolean
  gap?: string
}

const IsometricMarquee = React.forwardRef<
  HTMLDivElement,
  IsometricMarqueeProps
>(
  (
    {
      className,
      variant = 'default',
      items,
      columns = 4,
      speed = 28,
      pauseOnHover = true,
      fade = true,
      tiltAngle = 52,
      skewAngle = -34,
      interactive = false,
      gap = '1.15rem',
      children,
      onMouseMove,
      onMouseLeave,
      ...props
    },
    ref,
  ) => {
    const resolvedVariant: MarqueeVariant = variant ?? 'default'
    const colCount = Math.max(2, Math.min(6, Math.round(columns)))
    const stageRef = React.useRef<HTMLDivElement | null>(null)
    const [mouseTilt, setMouseTilt] = React.useState({ x: 0, y: 0 })

    // Normalize both declarative `items` and arbitrary `children` into column buckets
    const buckets = React.useMemo(() => {
      const cols: React.ReactNode[][] = Array.from(
        { length: colCount },
        () => [],
      )

      const nodes: React.ReactNode[] = items
        ? items.map((item, idx) => (
            <IsometricMarqueeTile
              key={item.id ?? `item-${idx}`}
              src={item.src}
              alt={item.alt}
              title={item.title}
              badge={item.badge}
            >
              {item.content}
            </IsometricMarqueeTile>
          ))
        : React.Children.toArray(children)

      nodes.forEach((node, idx) => {
        cols[idx % colCount].push(node)
      })
      return cols
    }, [items, children, colCount])

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (interactive) {
        const rect = e.currentTarget.getBoundingClientRect()
        const nx = (e.clientX - rect.left) / rect.width - 0.5
        const ny = (e.clientY - rect.top) / rect.height - 0.5
        setMouseTilt({ x: -ny * 8, y: nx * 10 })
      }
      onMouseMove?.(e)
    }

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
      if (interactive) {
        setMouseTilt({ x: 0, y: 0 })
      }
      onMouseLeave?.(e)
    }

    const marqueeStyle = {
      '--gap': gap,
      '--duration': `${speed}s`,
    } as React.CSSProperties

    return (
      <IsometricMarqueeContext.Provider value={{ variant: resolvedVariant }}>
        <div
          ref={ref}
          data-slot="isometric-marquee"
          data-variant={resolvedVariant}
          style={marqueeStyle}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={cn(
            isometricMarqueeVariants({ variant: resolvedVariant }),
            'h-[460px] sm:h-[540px] flex items-center justify-center [perspective:1200px]',
            className,
          )}
          {...props}
        >
          {/* Ambient radial backdrop accent */}
          {resolvedVariant === 'glow' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(168,85,247,0.18),transparent_65%)]"
            />
          )}

          {/* Tilted 3D plane */}
          <div
            ref={stageRef}
            className="relative w-[150%] sm:w-[140%] h-[170%] flex items-center justify-center transition-transform duration-300 ease-out [transform-style:preserve-3d]"
            style={{
              transform: `rotateX(${tiltAngle + mouseTilt.x}deg) rotateY(${mouseTilt.y}deg) rotateZ(${skewAngle}deg)`,
            }}
          >
            <div
              className="grid w-full h-full [gap:var(--gap)]"
              style={{
                gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
              }}
            >
              {buckets.map((colNodes, colIdx) => {
                const isReverse = colIdx % 2 === 1
                const colDuration = `${speed + (colIdx % 3) * 4}s`
                const trackCount = Math.max(
                  4,
                  Math.ceil(8 / Math.max(1, colNodes.length)),
                )
                return (
                  <div
                    key={colIdx}
                    data-slot="isometric-marquee-column"
                    className="group/col relative flex flex-col overflow-hidden h-full"
                  >
                    {Array.from({ length: trackCount }).map((_, dupIdx) => (
                      <div
                        key={dupIdx}
                        style={{
                          animationDuration: colDuration,
                          willChange: 'transform',
                        }}
                        className={cn(
                          'flex flex-col shrink-0 pb-[var(--gap)] [gap:var(--gap)] motion-reduce:animate-none',
                          isReverse
                            ? 'animate-marquee-vertical-reverse'
                            : 'animate-marquee-vertical',
                          pauseOnHover &&
                            'group-hover/col:[animation-play-state:paused]',
                        )}
                      >
                        {colNodes}
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Perimeter fade vignettes */}
          {fade && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 z-10 bg-gradient-to-b from-background via-background/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-10 bg-gradient-to-t from-background via-background/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-background/80 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-background/80 to-transparent"
              />
            </>
          )}
        </div>
      </IsometricMarqueeContext.Provider>
    )
  },
)
IsometricMarquee.displayName = 'IsometricMarquee'

export {
  IsometricMarquee,
  IsometricMarqueeTile,
  isometricMarqueeVariants,
  isometricMarqueeTileVariants,
}
