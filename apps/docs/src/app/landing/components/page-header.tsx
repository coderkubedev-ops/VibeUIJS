'use client'

import * as React from 'react'
import { cn } from '../../../lib/utils'

function PageHeader({
  className,
  children,
  ...props
}: React.ComponentProps<'section'>) {
  return (
    <section
      className={cn(
        'relative border-b border-border bg-background',
        className,
      )}
      {...props}
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-5 sm:gap-6 py-14 sm:py-20 lg:py-24 text-center">
          {children}
        </div>
      </div>
    </section>
  )
}

function PageHeaderHeading({
  className,
  ...props
}: React.ComponentProps<'h1'>) {
  return (
    <h1
      className={cn(
        'max-w-4xl text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-[-0.03em] text-balance text-foreground leading-[1.06]',
        className,
      )}
      {...props}
    />
  )
}

function PageHeaderDescription({
  className,
  ...props
}: React.ComponentProps<'p'>) {
  return (
    <p
      className={cn(
        'max-w-2xl text-sm sm:text-base md:text-lg text-balance text-muted-foreground leading-relaxed',
        className,
      )}
      {...props}
    />
  )
}

function PageActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center justify-center gap-3 pt-1',
        className,
      )}
      {...props}
    />
  )
}

export { PageActions, PageHeader, PageHeaderDescription, PageHeaderHeading }
