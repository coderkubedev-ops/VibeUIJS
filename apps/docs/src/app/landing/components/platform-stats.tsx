'use client'

import * as React from 'react'
import { docsConfig } from '../../../config/docs'

const GITHUB_REPO = 'coderkubedev-ops/VibeUIJS'
const VERIFIED_INITIAL_GITHUB_STARS = 3
const VERIFIED_APPLICATION_BLOCKS_COUNT = 9

function getLibraryCounts() {
  const uiSections = docsConfig.sidebarNav.filter(
    (s) => s.title !== 'Getting Started',
  )
  const totalComponents = uiSections.reduce(
    (sum, section) => sum + section.items.length,
    0,
  )
  const totalCategories = uiSections.length + 1
  return { totalComponents, totalCategories }
}

function AnimatedNumber({
  target,
  active,
}: {
  target: number
  active: boolean
}) {
  const [display, setDisplay] = React.useState(target)

  React.useEffect(() => {
    if (!active) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || target <= 0) {
      setDisplay(target)
      return
    }

    let rafId = 0
    const duration = 900
    const start = performance.now()
    setDisplay(0)

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * target))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [target, active])

  return <span className="tabular-nums">{display}</span>
}

/* -------------------------------------------------------------------------- */
/* Custom 3D-Inspired Vector Illustrations — Unified Purple Palette           */
/* Palette: #160D35, #6428D9, #853EFF, #B99AFF, #FFFFFF, #B8ACD0              */
/* -------------------------------------------------------------------------- */

function ComponentsPlatesIllustration() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      aria-hidden="true"
      className="h-24 w-32 drop-shadow-[0_10px_18px_rgba(100,40,217,0.25)]"
    >
      <defs>
        <linearGradient id="v-plate-top" x1="30" y1="16" x2="150" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B99AFF" />
          <stop offset="100%" stopColor="#6428D9" />
        </linearGradient>
        <linearGradient id="v-plate-mid" x1="30" y1="42" x2="150" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#853EFF" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#160D35" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="v-plate-bot" x1="30" y1="68" x2="150" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6428D9" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#160D35" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <path
        d="M90 72L146 96C151 98 151 104 146 106L90 130C86 132 82 132 78 130L34 106C29 104 29 98 34 96L78 72C82 70 86 70 90 72Z"
        fill="url(#v-plate-bot)"
        stroke="#B99AFF"
        strokeOpacity="0.25"
      />
      <path
        d="M90 46L146 70C151 72 151 78 146 80L90 104C86 106 82 106 78 104L34 80C29 78 29 72 34 70L78 46C82 44 86 44 90 46Z"
        fill="url(#v-plate-mid)"
        stroke="#B99AFF"
        strokeOpacity="0.38"
      />
      <path
        d="M90 18L146 42C151 44 151 50 146 52L90 76C86 78 82 78 78 76L34 52C29 50 29 44 34 42L78 18C82 16 86 16 90 18Z"
        fill="url(#v-plate-top)"
        stroke="#FFFFFF"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      <path
        d="M78 42L68 47L78 52M102 42L112 47L102 52M93 39L87 55"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CategoriesTilesIllustration() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      aria-hidden="true"
      className="h-24 w-32 drop-shadow-[0_10px_18px_rgba(100,40,217,0.25)]"
    >
      <defs>
        <linearGradient id="v-tile-1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#853EFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#160D35" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="v-tile-2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B99AFF" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#6428D9" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <g transform="rotate(8 90 70)">
        <rect x="34" y="16" width="50" height="48" rx="12" fill="url(#v-tile-1)" stroke="#B99AFF" strokeOpacity="0.45" />
        <rect x="44" y="28" width="30" height="22" rx="4" stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.9" />
        <line x1="44" y1="35" x2="74" y2="35" stroke="#B99AFF" strokeWidth="1.4" strokeOpacity="0.8" />

        <rect x="94" y="16" width="50" height="48" rx="12" fill="url(#v-tile-2)" stroke="#FFFFFF" strokeOpacity="0.45" />
        <path d="M113 31L129 40L113 49V31Z" fill="#FFFFFF" fillOpacity="0.95" />

        <rect x="34" y="74" width="50" height="48" rx="12" fill="url(#v-tile-1)" stroke="#B99AFF" strokeOpacity="0.4" />
        <path d="M59 88L73 95L59 102L45 95L59 88Z" fill="#FFFFFF" fillOpacity="0.92" />
        <path d="M47 101L59 107L71 101" stroke="#B99AFF" strokeWidth="1.6" strokeLinecap="round" />

        <rect x="94" y="74" width="50" height="48" rx="12" fill="url(#v-tile-1)" stroke="#B99AFF" strokeOpacity="0.45" />
        <path d="M119 86L131 93V106L119 113L107 106V93L119 86Z" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M107 93L119 100L131 93M119 100V113" stroke="#B99AFF" strokeWidth="1.4" />
      </g>
    </svg>
  )
}

function GitHubStarsIllustration() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      aria-hidden="true"
      className="h-24 w-32 drop-shadow-[0_10px_18px_rgba(100,40,217,0.25)]"
    >
      <defs>
        <linearGradient id="v-gh-plate" x1="36" y1="26" x2="132" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#853EFF" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#160D35" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="v-gh-badge" x1="112" y1="12" x2="152" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B99AFF" />
          <stop offset="100%" stopColor="#6428D9" />
        </linearGradient>
      </defs>
      <ellipse
        cx="86"
        cy="74"
        rx="68"
        ry="22"
        transform="rotate(-8 86 74)"
        stroke="#B99AFF"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      <rect
        x="40"
        y="28"
        width="88"
        height="88"
        rx="22"
        transform="rotate(-6 84 72)"
        fill="url(#v-gh-plate)"
        stroke="#B99AFF"
        strokeOpacity="0.48"
        strokeWidth="1.2"
      />
      <path
        d="M84 48C69.6 48 58 59.6 58 74C58 85.5 65.5 95.3 75.8 98.7C77.1 98.9 77.6 98.1 77.6 97.4V92.8C70.4 94.4 68.9 89.3 68.9 89.3C67.7 86.3 66 85.5 66 85.5C63.6 83.9 66.2 83.9 66.2 83.9C68.8 84.1 70.2 86.6 70.2 86.6C72.5 90.6 76.3 89.4 77.8 88.8C78 87.1 78.7 85.9 79.5 85.2C73.7 84.6 67.6 82.3 67.6 72.3C67.6 69.4 68.6 67.1 70.3 65.3C70 64.6 69.1 61.9 70.6 58.3C70.6 58.3 72.8 57.6 77.7 61C79.8 60.4 82 60.1 84.2 60.1C86.4 60.1 88.6 60.4 90.7 61C95.6 57.6 97.8 58.3 97.8 58.3C99.3 61.9 98.4 64.6 98.1 65.3C99.8 67.1 100.8 69.4 100.8 72.3C100.8 82.3 94.7 84.5 88.9 85.2C89.8 86 90.7 87.6 90.7 90V97.4C90.7 98.1 91.2 99 92.5 98.7C102.7 95.3 110.2 85.5 110.2 74C110 59.6 98.4 48 84 48Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
      <rect
        x="114"
        y="12"
        width="38"
        height="38"
        rx="11"
        fill="url(#v-gh-badge)"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
      />
      <path
        d="M133 21L135.9 26.9L142.4 27.8L137.7 32.4L138.8 38.9L133 35.8L127.2 38.9L128.3 32.4L123.6 27.8L130.1 26.9L133 21Z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function ApplicationBlocksIllustration() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      aria-hidden="true"
      className="h-24 w-32 drop-shadow-[0_10px_18px_rgba(100,40,217,0.25)]"
    >
      <defs>
        <linearGradient id="v-win-back" x1="56" y1="30" x2="156" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6428D9" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#160D35" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="v-win-front" x1="22" y1="22" x2="132" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#853EFF" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#160D35" stopOpacity="0.88" />
        </linearGradient>
      </defs>
      <g transform="skewY(-5) translate(16, 18)">
        <rect
          x="52"
          y="22"
          width="96"
          height="78"
          rx="12"
          fill="url(#v-win-back)"
          stroke="#B99AFF"
          strokeOpacity="0.35"
        />
      </g>
      <g transform="skewY(-5) translate(0, 6)">
        <rect
          x="22"
          y="24"
          width="110"
          height="84"
          rx="12"
          fill="url(#v-win-front)"
          stroke="#B99AFF"
          strokeOpacity="0.6"
          strokeWidth="1.2"
        />
        <line x1="22" y1="42" x2="132" y2="42" stroke="#B99AFF" strokeOpacity="0.3" />
        <circle cx="34" cy="33" r="2.2" fill="#FFFFFF" fillOpacity="0.85" />
        <circle cx="42" cy="33" r="2.2" fill="#B99AFF" fillOpacity="0.65" />
        <circle cx="50" cy="33" r="2.2" fill="#B8ACD0" fillOpacity="0.45" />

        <rect x="34" y="52" width="44" height="34" rx="6" fill="#6428D9" fillOpacity="0.45" stroke="#B99AFF" strokeOpacity="0.35" />
        <path d="M40 78L51 66L59 73L65 68L73 78H40Z" fill="#FFFFFF" fillOpacity="0.8" />
        <rect x="86" y="54" width="34" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.75" />
        <rect x="86" y="65" width="26" height="5" rx="2.5" fill="#B99AFF" fillOpacity="0.55" />
        <rect x="34" y="94" width="62" height="4" rx="2" fill="#B8ACD0" fillOpacity="0.45" />
      </g>
    </svg>
  )
}

export function PlatformStats() {
  const sectionRef = React.useRef<HTMLElement>(null)
  const [inView, setInView] = React.useState(false)
  const [githubStars, setGithubStars] = React.useState(
    VERIFIED_INITIAL_GITHUB_STARS,
  )

  const { totalComponents, totalCategories } = React.useMemo(
    () => getLibraryCounts(),
    [],
  )

  React.useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    const controller = new AbortController()
    fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.stargazers_count === 'number') {
          setGithubStars(data.stargazers_count)
        }
      })
      .catch(() => {})

    return () => controller.abort()
  }, [])

  const cards = [
    {
      id: 'total-components',
      value: totalComponents,
      title: 'Total Components',
      description: 'Primitives, motion & shaders',
      bgStyle:
        'linear-gradient(155deg, rgba(100, 40, 217, 0.20) 0%, #130B2E 54%, #0B0719 100%)',
      illustration: <ComponentsPlatesIllustration />,
      pattern: (
        <svg
          aria-hidden="true"
          viewBox="0 0 320 340"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        >
          <path
            d="M-20 265 C 60 220, 150 320, 340 250 L 340 360 L -20 360 Z"
            fill="rgba(133, 62, 255, 0.22)"
          />
          <path
            d="M-20 300 C 80 260, 190 340, 340 285 L 340 360 L -20 360 Z"
            fill="rgba(185, 154, 255, 0.14)"
          />
        </svg>
      ),
    },
    {
      id: 'component-categories',
      value: totalCategories,
      title: 'Component Categories',
      description: 'UI, Motion, Shaders & Blocks',
      bgStyle:
        'linear-gradient(195deg, rgba(133, 62, 255, 0.16) 0%, #130B2E 52%, #0B0719 100%)',
      illustration: <CategoriesTilesIllustration />,
      pattern: (
        <svg
          aria-hidden="true"
          viewBox="0 0 320 340"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        >
          <circle cx="40" cy="40" r="110" stroke="rgba(185, 154, 255, 0.18)" strokeWidth="1" />
          <circle cx="40" cy="40" r="165" stroke="rgba(133, 62, 255, 0.12)" strokeWidth="1" />
          <path
            d="M150 340 C 190 270, 260 255, 340 275 L 340 360 L 150 360 Z"
            fill="rgba(100, 40, 217, 0.2)"
          />
        </svg>
      ),
    },
    {
      id: 'github-stars',
      value: githubStars,
      title: 'GitHub Stars',
      description: 'Open-source repository',
      bgStyle:
        'linear-gradient(135deg, rgba(100, 40, 217, 0.18) 0%, #130B2E 56%, #0B0719 100%)',
      illustration: <GitHubStarsIllustration />,
      pattern: (
        <svg
          aria-hidden="true"
          viewBox="0 0 320 340"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        >
          <polygon points="180,0 340,0 340,180 230,140" fill="rgba(133, 62, 255, 0.12)" />
          <path
            d="M-20 315 L 340 230 L 340 360 L -20 360 Z"
            fill="rgba(185, 154, 255, 0.12)"
          />
        </svg>
      ),
    },
    {
      id: 'application-blocks',
      value: VERIFIED_APPLICATION_BLOCKS_COUNT,
      title: 'Application Blocks',
      description: 'Full-page production layouts',
      bgStyle:
        'linear-gradient(215deg, rgba(133, 62, 255, 0.18) 0%, #130B2E 54%, #0B0719 100%)',
      illustration: <ApplicationBlocksIllustration />,
      pattern: (
        <svg
          aria-hidden="true"
          viewBox="0 0 320 340"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        >
          <rect x="210" y="210" width="90" height="90" rx="18" fill="rgba(185, 154, 255, 0.1)" />
          <path
            d="M120 340 C 175 275, 250 260, 340 235 L 340 360 L 120 360 Z"
            fill="rgba(133, 62, 255, 0.2)"
          />
        </svg>
      ),
    },
  ]

  return (
    <section
      ref={sectionRef}
      aria-label="Platform Statistics"
      className="w-full bg-[#080808] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {cards.map((card) => (
            <div
              key={card.id}
              style={{ background: card.bgStyle }}
              className="group relative flex min-h-[272px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#B99AFF]/15 p-7 sm:p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B99AFF]/35"
            >
              {/* Unique Abstract Background Pattern */}
              {card.pattern}

              {/* Top Custom 3D-Inspired Vector Illustration */}
              <div className="relative z-10 flex justify-end transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02] motion-reduce:transform-none">
                {card.illustration}
              </div>

              {/* Bottom Metric Value, Title & Description */}
              <div className="relative z-10 mt-3 text-left">
                <div className="text-[42px] md:text-[46px] lg:text-[52px] font-semibold tracking-[-0.02em] text-[#FFFFFF] leading-none">
                  <AnimatedNumber target={card.value} active={inView} />
                </div>
                <h3 className="mt-3 text-[16px] md:text-[17px] lg:text-[18px] font-semibold tracking-[-0.01em] text-[#FFFFFF]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[13px] lg:text-[14px] font-normal text-[#B8ACD0] leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
