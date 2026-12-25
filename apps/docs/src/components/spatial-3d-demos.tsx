'use client'

import * as React from 'react'
import {
  Globe,
  Compass,
  Layers,
  Sparkles,
  Activity,
  Cpu,
  ArrowUpRight,
  MapPin,
} from 'lucide-react'
import {
  SpatialPin,
  IsometricMarquee,
  IsometricMarqueeTile,
  InteractiveGlobe,
  Badge,
  Button,
} from '@vibeuijs/ui'

/* -------------------------------------------------------------------------- */
/* Spatial Pin Demos                                                          */
/* -------------------------------------------------------------------------- */

export function SpatialPinDemoBasic() {
  return (
    <div className="flex min-h-[340px] w-full items-center justify-center py-8">
      <SpatialPin
        title="vibeuijs.com/edge"
        coordinate="37.77°N 122.41°W"
        variant="glow"
      >
        <div className="flex w-[260px] sm:w-[290px] flex-col gap-3 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
              Edge Cluster · US-W2
            </span>
            <Badge variant="glow" className="text-[10px]">
              99.98% SLA
            </Badge>
          </div>
          <h3 className="text-base font-bold text-foreground">
            VibeUIJS Edge Network
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Hover or focus this card to elevate the orbital beacon and trace telemetry in 3D space.
          </p>
          <div className="overflow-hidden rounded-xl border border-border/70 bg-muted/30">
            <img
              src="/images/blocks/dashboard-01.png"
              alt="VibeUIJS Analytics Block preview"
              className="h-28 w-full object-cover object-top"
            />
          </div>
        </div>
      </SpatialPin>
    </div>
  )
}

export function SpatialPinDemoPresets() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl py-6">
      <div className="flex flex-col items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-500">
          Glass Preset
        </span>
        <SpatialPin title="glass.vibeuijs.com" coordinate="51.50°N" variant="glass" active>
          <div className="w-[230px] space-y-2 text-left">
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <Layers className="h-3.5 w-3.5 text-sky-500" />
              <span>Frosted Surface</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Translucent backdrop blur with depth beacon elevation.
            </p>
          </div>
        </SpatialPin>
      </div>

      <div className="flex flex-col items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
          Glow Preset
        </span>
        <SpatialPin title="glow.vibeuijs.com" coordinate="35.67°N" variant="glow" active>
          <div className="w-[230px] space-y-2 text-left">
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>Ambient Radiance</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Primary neon beam and radial cursor tracking glow.
            </p>
          </div>
        </SpatialPin>
      </div>

      <div className="flex flex-col items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground">
          Retro Preset
        </span>
        <SpatialPin title="RETRO-01" coordinate="NYC" variant="retro" active>
          <div className="w-[230px] space-y-2 text-left">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase">
              <Compass className="h-3.5 w-3.5" />
              <span>Brutalist Frame</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Hard offset shadows and crisp square geometry.
            </p>
          </div>
        </SpatialPin>
      </div>

      <div className="flex flex-col items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-500 font-mono">
          Cyberpunk Preset
        </span>
        <SpatialPin title="NODE_09.SYS" coordinate="12.97°N" variant="cyberpunk" active>
          <div className="w-[230px] space-y-2 text-left">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
              <Cpu className="h-3.5 w-3.5" />
              <span>Matrix Telemetry</span>
            </div>
            <p className="text-[11px] text-emerald-400/75">
              Emerald laser beam with monospace coordinate badge.
            </p>
          </div>
        </SpatialPin>
      </div>
    </div>
  )
}

export function SpatialPinDemoRealWorld() {
  const deployments = [
    {
      title: 'us-west-1 · Analytics',
      coord: '18ms',
      heading: 'Revenue Telemetry',
      desc: 'Live dashboard block deployed across edge pops.',
      img: '/images/blocks/crypto-glass-01.png',
      href: '/blocks/crypto-glass-01',
      variant: 'glass' as const,
    },
    {
      title: 'eu-central · Storefront',
      coord: '22ms',
      heading: 'Commerce UI Kit',
      desc: 'Interactive cart drawer and product showcase.',
      img: '/images/blocks/ecommerce-01.png',
      href: '/blocks/ecommerce-01',
      variant: 'glow' as const,
    },
  ]

  return (
    <div className="flex flex-wrap items-center justify-center gap-8 py-6 w-full">
      {deployments.map((d) => (
        <SpatialPin
          key={d.title}
          title={d.title}
          coordinate={d.coord}
          href={d.href}
          variant={d.variant}
        >
          <div className="w-[250px] space-y-3 text-left">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                <MapPin className="h-3 w-3" />
                Live Block
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
            </div>
            <div className="text-sm font-bold text-foreground">{d.heading}</div>
            <p className="text-xs text-muted-foreground">{d.desc}</p>
            <img
              src={d.img}
              alt={d.heading}
              className="h-24 w-full rounded-lg border border-border/60 object-cover object-top"
            />
          </div>
        </SpatialPin>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Isometric Marquee Demos                                                    */
/* -------------------------------------------------------------------------- */

const VIBE_SHOWCASE_TILES = [
  { id: '1', src: '/images/blocks/dashboard-01.png', title: 'Analytics Dashboard', badge: 'Dashboard' },
  { id: '2', src: '/images/blocks/ecommerce-01.png', title: 'Commerce Storefront', badge: 'Store' },
  { id: '3', src: '/images/blocks/chat-01.png', title: 'AI Chat Workspace', badge: 'Assistant' },
  { id: '4', src: '/images/blocks/crypto-glass-01.png', title: 'Crypto Glass UI', badge: 'Web3' },
  { id: '5', src: '/images/blocks/kanban-01.png', title: 'Agile Kanban Board', badge: 'Sprint' },
  { id: '6', src: '/images/blocks/pricing-01.png', title: 'SaaS Pricing Matrix', badge: 'Billing' },
  { id: '7', src: '/images/blocks/auth-01.png', title: 'Auth Flow Templates', badge: 'Auth' },
  { id: '8', src: '/images/blocks/ecommerce-02.png', title: 'Product Gallery Block', badge: 'Catalog' },
  { id: '9', src: '/images/dashboard-1.jpg', title: 'Preset Overview', badge: 'Theme' },
  { id: '10', src: '/images/dashboard-2.jpg', title: 'Sidebar Layout', badge: 'Shell' },
  { id: '11', src: '/images/dashboard-3.jpg', title: 'Metric Cards', badge: 'Charts' },
  { id: '12', src: '/images/dashboard-1-dark.jpg', title: 'Dark Mode Studio', badge: 'Studio' },
]

export function IsometricMarqueeDemoBasic() {
  return (
    <IsometricMarquee
      items={VIBE_SHOWCASE_TILES}
      columns={4}
      speed={28}
      variant="default"
      interactive
      className="h-[460px] sm:h-[540px]"
    />
  )
}

export function IsometricMarqueeDemoPresets() {
  const miniItems = VIBE_SHOWCASE_TILES.slice(0, 6)
  const presets = [
    { key: 'glass', label: 'Glass', color: 'text-sky-500' },
    { key: 'glow', label: 'Glow', color: 'text-primary' },
    { key: 'retro', label: 'Retro', color: 'text-foreground' },
    { key: 'cyberpunk', label: 'Cyberpunk', color: 'text-emerald-500 font-mono' },
  ] as const

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {presets.map((p) => (
        <div key={p.key} className="space-y-2 text-left">
          <div className={`text-xs font-semibold ${p.color}`}>{p.label}</div>
          <IsometricMarquee
            items={miniItems}
            columns={3}
            speed={24}
            variant={p.key}
            className="h-[250px] sm:h-[270px]"
          />
        </div>
      ))}
    </div>
  )
}

export function IsometricMarqueeDemoRealWorld() {
  const cards = [
    { name: 'Button', tag: 'UI Primitive', metric: '5 Presets' },
    { name: 'Data Chart', tag: 'Recharts', metric: '34 Views' },
    { name: 'Kanban 01', tag: 'Block', metric: 'Drag & Drop' },
    { name: 'Lightfall', tag: 'WebGL', metric: '60 FPS' },
    { name: 'Command', tag: 'Navigation', metric: 'Cmd+K' },
    { name: 'Spatial Pin', tag: '3D Card', metric: 'Tilt Beacon' },
    { name: 'Sheet', tag: 'Overlay', metric: 'Radix UI' },
    { name: 'Interactive Globe', tag: 'WebGL 3D', metric: 'Live Arcs' },
    { name: 'Bento Grid', tag: 'Layout', metric: 'Responsive' },
    { name: 'Tabs', tag: 'Primitives', metric: '5 Themes' },
    { name: 'Spotlight Card', tag: 'Interactive', metric: 'Cursor Glow' },
    { name: 'Auth 01', tag: 'Block', metric: 'Multi-View' },
  ]

  return (
    <IsometricMarquee columns={4} speed={26} variant="default" className="h-[420px]">
      {cards.map((c) => (
        <IsometricMarqueeTile key={c.name} title={c.name} badge={c.tag}>
          <div className="flex items-center justify-between pt-1 text-[10px] text-muted-foreground font-mono">
            <span>{c.metric}</span>
            <Activity className="h-3 w-3 text-primary" />
          </div>
        </IsometricMarqueeTile>
      ))}
    </IsometricMarquee>
  )
}

/* -------------------------------------------------------------------------- */
/* Interactive Globe Demos                                                    */
/* -------------------------------------------------------------------------- */

export function InteractiveGlobeDemoBasic() {
  return (
    <InteractiveGlobe
      variant="default"
      className="h-[440px] sm:h-[520px] w-full"
    />
  )
}

export function InteractiveGlobeDemoPresets() {
  const presets = [
    { key: 'glass', label: 'Glass', color: 'text-sky-500' },
    { key: 'glow', label: 'Glow', color: 'text-primary' },
    { key: 'retro', label: 'Retro', color: 'text-foreground' },
    { key: 'cyberpunk', label: 'Cyberpunk', color: 'text-emerald-500 font-mono' },
  ] as const

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full p-6">
      {presets.map((p) => (
        <div key={p.key} className="space-y-2 text-left">
          <div className={`text-xs font-semibold ${p.color}`}>{p.label}</div>
          <InteractiveGlobe
            variant={p.key}
            className="h-[280px] min-h-[280px]"
          />
        </div>
      ))}
    </div>
  )
}

export function InteractiveGlobeDemoRealWorld() {
  const [region, setRegion] = React.useState<'americas' | 'europe' | 'apac'>('americas')

  const regionConfig = {
    americas: {
      label: 'Americas Mesh',
      latency: '14 ms avg',
      lat: 20,
      lng: -70,
      markers: [
        { lat: 37.7749, lng: -122.4194, label: 'San Francisco', initials: 'SF' },
        { lat: 40.7128, lng: -74.006, label: 'New York', initials: 'NY' },
        { lat: -23.5505, lng: -46.6333, label: 'Sao Paulo', initials: 'SP' },
      ],
      arcs: [
        { from: [37.7749, -122.4194] as [number, number], to: [40.7128, -74.006] as [number, number] },
        { from: [40.7128, -74.006] as [number, number], to: [-23.5505, -46.6333] as [number, number] },
      ],
    },
    europe: {
      label: 'Europe Core',
      latency: '11 ms avg',
      lat: 48,
      lng: 10,
      markers: [
        { lat: 51.5074, lng: -0.1278, label: 'London', initials: 'LD' },
        { lat: 50.1109, lng: 8.6821, label: 'Frankfurt', initials: 'FR' },
        { lat: 59.3293, lng: 18.0686, label: 'Stockholm', initials: 'ST' },
      ],
      arcs: [
        { from: [51.5074, -0.1278] as [number, number], to: [50.1109, 8.6821] as [number, number] },
        { from: [50.1109, 8.6821] as [number, number], to: [59.3293, 18.0686] as [number, number] },
      ],
    },
    apac: {
      label: 'Asia-Pacific Edge',
      latency: '19 ms avg',
      lat: 18,
      lng: 112,
      markers: [
        { lat: 12.9716, lng: 77.5946, label: 'Bengaluru', initials: 'BL' },
        { lat: 1.3521, lng: 103.8198, label: 'Singapore', initials: 'SG' },
        { lat: 35.6762, lng: 139.6503, label: 'Tokyo', initials: 'TY' },
        { lat: -33.8688, lng: 151.2093, label: 'Sydney', initials: 'SY' },
      ],
      arcs: [
        { from: [12.9716, 77.5946] as [number, number], to: [1.3521, 103.8198] as [number, number] },
        { from: [1.3521, 103.8198] as [number, number], to: [35.6762, 139.6503] as [number, number] },
        { from: [35.6762, 139.6503] as [number, number], to: [-33.8688, 151.2093] as [number, number] },
      ],
    },
  }[region]

  return (
    <div className="w-full flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-card/50 px-5 py-3.5">
        <div className="flex items-center gap-2 text-left">
          <Globe className="h-4 w-4 text-primary" />
          <div>
            <div className="text-sm font-bold">{regionConfig.label}</div>
            <div className="text-[11px] text-muted-foreground font-mono">
              {regionConfig.latency} · Drag globe to inspect routes
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {(['americas', 'europe', 'apac'] as const).map((key) => (
            <Button
              key={key}
              size="sm"
              variant={region === key ? 'default' : 'outline'}
              onClick={() => setRegion(key)}
              className="h-7 px-2.5 text-xs uppercase"
            >
              {key}
            </Button>
          ))}
        </div>
      </div>

      <InteractiveGlobe
        variant="default"
        initialLat={regionConfig.lat}
        initialLng={regionConfig.lng}
        markers={regionConfig.markers}
        arcs={regionConfig.arcs}
        className="h-[420px] w-full"
      />
    </div>
  )
}
