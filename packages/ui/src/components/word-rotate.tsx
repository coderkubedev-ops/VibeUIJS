'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, type MotionProps } from 'motion/react'

import { cn } from '../lib/utils'

const motionElements = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} as const

export interface WordRotateProps {
  words: string[]
  duration?: number
  motionProps?: MotionProps
  className?: string
  as?: keyof typeof motionElements
}

export function WordRotate({
  words,
  duration = 2500,
  motionProps = {
    initial: { opacity: 0, y: -50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 50 },
    transition: { duration: 0.25, ease: 'easeOut' },
  },
  className,
  as = 'h1',
}: WordRotateProps) {
  const [index, setIndex] = useState(0)
  const MotionComponent = motionElements[as] ?? motion.h1

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length)
    }, duration)

    return () => clearInterval(interval)
  }, [words, duration])

  return (
    <div className="overflow-hidden py-2" data-slot="word-rotate">
      <AnimatePresence mode="wait">
        <MotionComponent
          key={words[index]}
          className={cn(className)}
          {...motionProps}
        >
          {words[index]}
        </MotionComponent>
      </AnimatePresence>
    </div>
  )
}
