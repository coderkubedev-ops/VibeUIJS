'use client'

import * as React from 'react'
import { Renderer, Camera, Transform, Mesh, Program, Sphere, Texture, Vec3 } from 'ogl'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const interactiveGlobeVariants = tv({
  base: 'relative flex items-center justify-center overflow-hidden select-none transition-all duration-300',
  variants: {
    variant: {
      default: 'bg-zinc-950 text-foreground',
      glass:
        'rounded-2xl bg-zinc-950/85 backdrop-blur-md text-white shadow-lg',
      glow:
        'rounded-2xl bg-zinc-950 text-white shadow-[0_0_36px_rgba(168,85,247,0.24)]',
      retro:
        'rounded-none border-2 border-foreground bg-zinc-950 text-white shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] dark:shadow-[5px_5px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/60 bg-black text-emerald-400 font-mono shadow-[0_0_28px_rgba(16,185,129,0.22)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface GlobeMarker {
  lat: number
  lng: number
  label?: string
  avatar?: string
  initials?: string
  color?: string
  size?: number
  stemHeight?: number
}

export interface GlobeArc {
  from: [number, number]
  to: [number, number]
  color?: string
}

export interface InteractiveGlobeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof interactiveGlobeVariants> {
  markers?: GlobeMarker[]
  arcs?: GlobeArc[]
  autoRotateSpeed?: number
  interactive?: boolean
  showHud?: boolean
  showArcs?: boolean
  atmosphereColor?: string
  arcColor?: string
  markerColor?: string
  pinStemHeight?: number
  initialLat?: number
  initialLng?: number
  onMarkerClick?: (marker: GlobeMarker) => void
}

const DEFAULT_MARKERS: GlobeMarker[] = [
  {
    lat: 40.7128,
    lng: -74.006,
    label: 'New York Edge',
    initials: 'NY',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop',
  },
  {
    lat: 51.5074,
    lng: -0.1278,
    label: 'London Hub',
    initials: 'LD',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop',
  },
  {
    lat: 37.7749,
    lng: -122.4194,
    label: 'San Francisco',
    initials: 'SF',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop',
  },
  {
    lat: 12.9716,
    lng: 77.5946,
    label: 'Bengaluru Core',
    initials: 'BL',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop',
  },
  {
    lat: 35.6762,
    lng: 139.6503,
    label: 'Tokyo Edge',
    initials: 'TY',
  },
  {
    lat: -23.5505,
    lng: -46.6333,
    label: 'Sao Paulo',
    initials: 'SP',
  },
]

const DEFAULT_ARCS: GlobeArc[] = [
  { from: [37.7749, -122.4194], to: [40.7128, -74.006] },
  { from: [40.7128, -74.006], to: [51.5074, -0.1278] },
  { from: [51.5074, -0.1278], to: [12.9716, 77.5946] },
  { from: [12.9716, 77.5946], to: [35.6762, 139.6503] },
  { from: [40.7128, -74.006], to: [-23.5505, -46.6333] },
]

// Compact geographic continent polygons ([lng, lat][]) for crisp satellite Earth texture
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // North & Central America
  [
    [-168, 66], [-161, 70], [-140, 70], [-125, 71], [-95, 73], [-80, 70],
    [-62, 66], [-56, 53], [-64, 44], [-71, 41], [-76, 35], [-81, 25],
    [-83, 29], [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-83, 10],
    [-78, 8], [-82, 8], [-90, 14], [-105, 19], [-112, 27], [-117, 32],
    [-124, 41], [-125, 49], [-136, 58], [-152, 60], [-166, 60],
  ],
  // Hudson Bay / Baffin cutout Islands & Greenland
  [
    [-54, 60], [-42, 60], [-32, 68], [-18, 76], [-28, 82], [-58, 81],
    [-72, 77], [-62, 70],
  ],
  // South America
  [
    [-78, 9], [-72, 12], [-62, 10], [-50, 1], [-35, -6], [-38, -14],
    [-40, -22], [-48, -28], [-53, -34], [-62, -41], [-66, -49], [-68, -55],
    [-74, -52], [-74, -40], [-71, -30], [-70, -18], [-77, -12], [-81, -5],
    [-79, 2],
  ],
  // Europe (mainland + Iberia + Italy + Scandinavia)
  [
    [-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [9, 58],
    [5, 61], [15, 69], [28, 71], [42, 68], [58, 69], [60, 56], [48, 46],
    [38, 45], [29, 41], [23, 37], [19, 40], [16, 38], [12, 43], [8, 44],
    [3, 42], [-5, 36],
  ],
  // UK & Ireland
  [
    [-6, 50], [1, 51], [0, 55], [-4, 58], [-7, 56], [-5, 52],
  ],
  [
    [-10, 52], [-6, 52], [-6, 55], [-10, 54],
  ],
  // Africa
  [
    [-6, 36], [10, 37], [12, 33], [25, 32], [32, 31], [38, 22], [43, 12],
    [51, 12], [46, 2], [40, -5], [40, -16], [35, -24], [28, -33], [18, -35],
    [14, -22], [12, -12], [9, 4], [2, 6], [-8, 5], [-17, 15], [-16, 24],
    [-10, 31],
  ],
  // Madagascar
  [
    [49, -12], [50, -19], [46, -25], [43, -23], [45, -16],
  ],
  // Asia + Middle East + India + Indochina + Siberia
  [
    [27, 41], [36, 37], [35, 31], [39, 21], [44, 13], [59, 22], [56, 26],
    [49, 30], [58, 25], [67, 24], [73, 18], [77, 8], [81, 14], [89, 22],
    [97, 16], [100, 13], [103, 2], [105, 9], [109, 15], [107, 21], [116, 23],
    [122, 30], [120, 36], [126, 39], [129, 35], [131, 43], [141, 52],
    [140, 58], [156, 61], [163, 56], [178, 66], [168, 70], [135, 72],
    [104, 77], [72, 73], [60, 69], [58, 50], [48, 46], [40, 44], [36, 41],
  ],
  // Japan & Maritime SE Asia & Indonesia
  [
    [130, 32], [135, 34], [140, 36], [142, 41], [145, 44], [140, 43], [137, 37], [132, 34],
  ],
  [
    [96, 5], [104, -1], [106, -7], [114, -8], [105, -5], [99, 2],
  ],
  [
    [109, 2], [117, 5], [118, -3], [111, -3],
  ],
  [
    [131, -2], [141, -4], [148, -9], [141, -8], [135, -5],
  ],
  // Australia & New Zealand
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [138, -16], [142, -11],
    [146, -17], [153, -27], [150, -37], [142, -38], [135, -35], [129, -32],
    [122, -34], [115, -34], [113, -26],
  ],
  [
    [167, -46], [173, -41], [178, -38], [174, -35], [171, -42],
  ],
  // Antarctica rim
  [
    [-180, -73], [-120, -72], [-60, -64], [0, -70], [60, -68], [120, -67], [180, -72], [180, -90], [-180, -90],
  ],
]

function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123
  return n - Math.floor(n)
}

function valueNoise2D(x: number, y: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const u = fx * fx * (3 - 2 * fx)
  const v = fy * fy * (3 - 2 * fy)
  const a = hash2D(ix, iy)
  const b = hash2D(ix + 1, iy)
  const c = hash2D(ix, iy + 1)
  const d = hash2D(ix + 1, iy + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}

function fbm2D(x: number, y: number): number {
  let sum = 0
  let amp = 0.5
  let freq = 1
  for (let i = 0; i < 4; i++) {
    sum += amp * valueNoise2D(x * freq, y * freq)
    freq *= 2.05
    amp *= 0.5
  }
  return sum
}

function createEarthTextureCanvas(
  mode: 'natural' | 'cyberpunk' | 'retro',
): HTMLCanvasElement {
  const W = 1024
  const H = 512

  // 1. Rasterize land vs sea mask using high-resolution geographic polygons
  const maskCanvas = document.createElement('canvas')
  maskCanvas.width = W
  maskCanvas.height = H
  const mctx = maskCanvas.getContext('2d')!
  mctx.fillStyle = '#000000'
  mctx.fillRect(0, 0, W, H)
  mctx.fillStyle = '#ffffff'
  mctx.shadowColor = '#ffffff'
  mctx.shadowBlur = 11

  for (const poly of CONTINENT_POLYGONS) {
    mctx.beginPath()
    poly.forEach(([lng, lat], i) => {
      const px = ((lng + 180) / 360) * W
      const py = ((90 - lat) / 180) * H
      if (i === 0) mctx.moveTo(px, py)
      else mctx.lineTo(px, py)
    })
    mctx.closePath()
    mctx.fill()
  }

  const maskData = mctx.getImageData(0, 0, W, H).data

  // 2. Shade realistic Earth ocean bathymetry, fractal coastlines, biomes & polar ice
  const texCanvas = document.createElement('canvas')
  texCanvas.width = W
  texCanvas.height = H
  const tctx = texCanvas.getContext('2d')!
  const img = tctx.createImageData(W, H)
  const out = img.data

  for (let y = 0; y < H; y++) {
    const lat = 90 - (y / H) * 180
    const absLat = Math.abs(lat)
    for (let x = 0; x < W; x++) {
      const idx = (y * W + x) * 4
      const maskVal = maskData[idx] / 255
      const lng = (x / W) * 360 - 180

      const n1 = fbm2D(x * 0.022, y * 0.022)
      const n2 = fbm2D(x * 0.068 + 17.3, y * 0.068 + 9.1)
      const n3 = fbm2D(x * 0.14 + 41.7, y * 0.14 + 23.4)
      // Fractal shoreline warp breaks straight polygon segments into organic coastlines
      const shoreline = maskVal + (n2 - 0.5) * 0.24 + (n3 - 0.5) * 0.14

      if (mode === 'cyberpunk') {
        const gridLine = x % 32 === 0 || y % 32 === 0 ? 1 : 0
        if (shoreline > 0.48) {
          const glow = 0.45 + n2 * 0.55
          out[idx] = Math.round(6 + glow * 16)
          out[idx + 1] = Math.round(72 + glow * 125)
          out[idx + 2] = Math.round(54 + glow * 75)
        } else {
          const shelf = Math.max(0, Math.min(1, maskVal * 2.1))
          out[idx] = gridLine ? 10 : 2
          out[idx + 1] = Math.round(12 + shelf * 55 + (gridLine ? 36 : 0))
          out[idx + 2] = Math.round(18 + shelf * 45 + (gridLine ? 28 : 0))
        }
        out[idx + 3] = shoreline > 0.48 ? 160 : 255
        continue
      }

      if (shoreline > 0.48) {
        const polarFactor = Math.max(0, Math.min(1, (absLat - 57 + (n1 - 0.5) * 14) / 11))
        const aridBelt =
          Math.exp(-((absLat - 25) ** 2) / 155) *
          (lng > -18 && lng < 68 ? 1.12 : 0.72)
        const aridAustralia =
          lat < -15 && lat > -34 && lng > 115 && lng < 146 ? 0.95 : 0
        const desert = Math.max(
          0,
          Math.min(1, (Math.max(aridBelt, aridAustralia) + (n2 - 0.5) * 0.45) * 0.85),
        )
        const ridge = Math.max(0, n3 - 0.48) * 1.6

        // Rich dark satellite greenery + mountain topography
        let r = 24 + n1 * 28 + ridge * 68
        let g = 58 + n1 * 42 + ridge * 38
        let b = 22 + n1 * 16 + ridge * 10

        r = r * (1 - desert) + (142 + n2 * 38) * desert
        g = g * (1 - desert) + (116 + n2 * 28) * desert
        b = b * (1 - desert) + (74 + n2 * 20) * desert

        r = r * (1 - polarFactor) + 234 * polarFactor
        g = g * (1 - polarFactor) + 240 * polarFactor
        b = b * (1 - polarFactor) + 247 * polarFactor

        if (mode === 'retro') {
          r = Math.round(r / 36) * 36
          g = Math.round(g / 36) * 36
          b = Math.round(b / 36) * 36
        }

        out[idx] = Math.min(255, Math.round(r))
        out[idx + 1] = Math.min(255, Math.round(g))
        out[idx + 2] = Math.min(255, Math.round(b))
        out[idx + 3] = 135
      } else {
        // Deep abyssal cobalt ocean -> subtle sapphire coastal shelf
        const shelf = Math.pow(Math.max(0, Math.min(1, maskVal / 0.48)), 1.6)
        const wave = n1 * 6
        out[idx] = Math.round(3 + shelf * 14 + wave * 0.3)
        out[idx + 1] = Math.round(11 + shelf * 52 + wave * 0.5)
        out[idx + 2] = Math.round(34 + shelf * 98 + wave * 0.8)
        out[idx + 3] = 255
      }
    }
  }

  tctx.putImageData(img, 0, 0)
  return texCanvas
}

function latLngToSphereVec(lat: number, lng: number, radius = 1): [number, number, number] {
  const u = (lng + 180) / 360
  const v = (90 - lat) / 180
  const phi = u * Math.PI * 2
  const theta = v * Math.PI
  return [
    -radius * Math.cos(phi) * Math.sin(theta),
    radius * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta),
  ]
}

const GLOBE_VERTEX = `
attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  vUv = uv;
  vec4 mvPosition = viewMatrix * modelMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
}
`

const GLOBE_FRAGMENT = `
precision highp float;

uniform sampler2D tMap;
uniform vec3 uAtmosphereColor;
uniform vec3 uSunDir;
uniform float uAtmoIntensity;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  vec4 tex = texture2D(tMap, vUv);
  vec3 albedo = tex.rgb;
  float oceanMask = smoothstep(0.55, 0.95, tex.a);

  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewDir);
  vec3 L = normalize(uSunDir);

  // Day/night terminator shading (keeps night side moody like satellite Earth)
  float ndotl = dot(N, L);
  float diffuse = smoothstep(-0.22, 0.72, ndotl);
  float ambient = 0.08;

  // Crisp subtle ocean glint instead of chalky specular highlight
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 96.0) * (0.04 + oceanMask * 0.16) * smoothstep(0.0, 0.45, ndotl);

  // Atmospheric Fresnel rim scattering
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);
  vec3 color = albedo * (ambient + diffuse * 0.96) + vec3(0.68, 0.84, 1.0) * spec;
  color += uAtmosphereColor * fresnel * (0.35 + diffuse * 0.65) * uAtmoIntensity;

  gl_FragColor = vec4(color, 1.0);
}
`

const ATMO_VERTEX = `
attribute vec3 position;
attribute vec3 normal;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;

varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  vec4 mvPosition = viewMatrix * modelMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPosition.xyz);
  gl_Position = projectionMatrix * mvPosition;
}
`

const ATMO_FRAGMENT = `
precision highp float;

uniform vec3 uAtmosphereColor;
uniform float uAtmoIntensity;

varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewDir);
  // On culled backfaces dot(N, V) approaches 0 at the outer rim -> fades smoothly to 0
  float rim = pow(clamp(-dot(N, V), 0.0, 1.0), 3.2);
  gl_FragColor = vec4(uAtmosphereColor, rim * 1.15 * uAtmoIntensity);
}
`

function hexToUnitRgb(color?: string): [number, number, number] {
  if (!color || !color.startsWith('#')) return [0.28, 0.56, 1.0]
  const hex = color.replace('#', '')
  const full =
    hex.length === 3
      ? hex
          .split('')
          .map((c) => c + c)
          .join('')
      : hex.padEnd(6, '0')
  return [
    parseInt(full.slice(0, 2), 16) / 255,
    parseInt(full.slice(2, 4), 16) / 255,
    parseInt(full.slice(4, 6), 16) / 255,
  ]
}

const VARIANT_CONFIG = {
  default: {
    atmoHex: '#3b82f6',
    atmoIntensity: 1.0,
    arcColor: '#60a5fa',
    markerColor: '#60a5fa',
    texMode: 'natural' as const,
  },
  glass: {
    atmoHex: '#38bdf8',
    atmoIntensity: 1.15,
    arcColor: '#38bdf8',
    markerColor: '#38bdf8',
    texMode: 'natural' as const,
  },
  glow: {
    atmoHex: '#8b5cf6',
    atmoIntensity: 1.35,
    arcColor: '#c084fc',
    markerColor: '#a855f7',
    texMode: 'natural' as const,
  },
  retro: {
    atmoHex: '#f59e0b',
    atmoIntensity: 0.75,
    arcColor: '#f59e0b',
    markerColor: '#f59e0b',
    texMode: 'retro' as const,
  },
  cyberpunk: {
    atmoHex: '#10b981',
    atmoIntensity: 1.3,
    arcColor: '#34d399',
    markerColor: '#10b981',
    texMode: 'cyberpunk' as const,
  },
} as const

const InteractiveGlobe = React.forwardRef<HTMLDivElement, InteractiveGlobeProps>(
  (
    {
      className,
      variant = 'default',
      markers = DEFAULT_MARKERS,
      arcs = DEFAULT_ARCS,
      autoRotateSpeed = 0.18,
      interactive = true,
      showHud = true,
      showArcs = true,
      atmosphereColor,
      arcColor,
      markerColor,
      pinStemHeight = 0.16,
      initialLat = 20,
      initialLng = -62,
      onMarkerClick,
      ...props
    },
    ref,
  ) => {
    const resolvedVariant = variant ?? 'default'
    const preset = VARIANT_CONFIG[resolvedVariant]
    const resolvedArcColor = arcColor ?? preset.arcColor
    const resolvedMarkerColor = markerColor ?? preset.markerColor

    const hostRef = React.useRef<HTMLDivElement | null>(null)
    const glCanvasRef = React.useRef<HTMLCanvasElement | null>(null)
    const stemGroupRef = React.useRef<SVGGElement | null>(null)
    const arcGroupRef = React.useRef<SVGGElement | null>(null)
    const pinRefs = React.useRef<Array<HTMLButtonElement | null>>([])

    const rotRef = React.useRef({
      yaw: ((-90 - initialLng) * Math.PI) / 180,
      pitch: (initialLat * Math.PI) / 180,
      vx: 0,
      vy: 0,
      dragging: false,
      lastX: 0,
      lastY: 0,
    })

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        hostRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
      },
      [ref],
    )

    React.useEffect(() => {
      rotRef.current.yaw = ((-90 - initialLng) * Math.PI) / 180
      rotRef.current.pitch = (initialLat * Math.PI) / 180
    }, [initialLat, initialLng])

    React.useEffect(() => {
      const host = hostRef.current
      const canvas = glCanvasRef.current
      if (!host || !canvas || typeof WebGLRenderingContext === 'undefined') return

      let renderer: Renderer | null = null
      let gl: Renderer['gl'] | null = null

      try {
        renderer = new Renderer({
          canvas,
          alpha: true,
          antialias: true,
          dpr: Math.min(window.devicePixelRatio || 1, 2),
        })
        gl = renderer.gl
      } catch {
        return
      }

      if (!renderer || !gl) return

      const camera = new Camera(gl, { fov: 36, near: 0.1, far: 100 })
      camera.position.set(0, 0, 3.15)

      const scene = new Transform()
      const texCanvas = createEarthTextureCanvas(preset.texMode)
      const earthTex = new Texture(gl, {
        image: texCanvas,
        generateMipmaps: true,
      })

      const atmoRgb = hexToUnitRgb(atmosphereColor ?? preset.atmoHex)
      const sphereGeo = new Sphere(gl, {
        radius: 0.82,
        widthSegments: 72,
        heightSegments: 54,
      })

      const earthProgram = new Program(gl, {
        vertex: GLOBE_VERTEX,
        fragment: GLOBE_FRAGMENT,
        uniforms: {
          tMap: { value: earthTex },
          uAtmosphereColor: { value: atmoRgb },
          uSunDir: { value: [0.68, 0.36, 0.62] },
          uAtmoIntensity: { value: preset.atmoIntensity },
        },
      })
      const earthMesh = new Mesh(gl, { geometry: sphereGeo, program: earthProgram })
      earthMesh.setParent(scene)

      const atmoGeo = new Sphere(gl, {
        radius: 0.88,
        widthSegments: 48,
        heightSegments: 32,
      })
      const atmoProgram = new Program(gl, {
        vertex: ATMO_VERTEX,
        fragment: ATMO_FRAGMENT,
        uniforms: {
          uAtmosphereColor: { value: atmoRgb },
          uAtmoIntensity: { value: preset.atmoIntensity },
        },
        transparent: true,
        depthWrite: false,
        cullFace: gl.FRONT,
      })
      const atmoMesh = new Mesh(gl, { geometry: atmoGeo, program: atmoProgram })
      atmoMesh.setParent(scene)

      let width = host.clientWidth || 500
      let height = host.clientHeight || 420

      const resize = () => {
        if (!host || !renderer) return
        width = host.clientWidth || 500
        height = host.clientHeight || 420
        const aspect = width / height
        renderer.setSize(width, height)
        camera.perspective({ aspect })
        camera.position.z = Math.max(3.15, 3.15 / Math.min(1, aspect))
      }
      resize()

      const ro = new ResizeObserver(resize)
      ro.observe(host)

      const tmpSurf = new Vec3()
      const tmpTip = new Vec3()
      const tmpFrom = new Vec3()
      const tmpMid = new Vec3()
      const tmpTo = new Vec3()
      const radius = 0.82

      let rafId = 0
      let lastTime = performance.now()

      const projectWorldPoint = (
        vec: [number, number, number],
        out: Vec3,
      ): { x: number; y: number; camZ: number } => {
        out.set(vec[0], vec[1], vec[2])
        out.applyMatrix4(earthMesh.worldMatrix)
        // Track z relative to sphere center before projection for front/back horizon occlusion
        const worldZ = out.z
        camera.project(out)
        return {
          x: (out.x * 0.5 + 0.5) * width,
          y: (-out.y * 0.5 + 0.5) * height,
          camZ: worldZ,
        }
      }

      const animate = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05)
        lastTime = now
        const st = rotRef.current

        if (!st.dragging) {
          st.yaw += autoRotateSpeed * dt + st.vx
          st.pitch = Math.max(-0.95, Math.min(0.95, st.pitch + st.vy))
          st.vx *= 0.92
          st.vy *= 0.92
        }

        earthMesh.rotation.set(st.pitch, st.yaw, 0)
        atmoMesh.rotation.set(st.pitch, st.yaw, 0)

        renderer?.render({ scene, camera })
        earthMesh.updateMatrixWorld()

        // Sync SVG arc overlays in 3D space
        const arcGroup = arcGroupRef.current
        if (arcGroup) {
          if (!showArcs) {
            arcGroup.innerHTML = ''
          } else {
            let arcSvg = ''
            const pulse = (now * 0.00055) % 1
            for (let i = 0; i < arcs.length; i++) {
              const arc = arcs[i]
              const a3 = latLngToSphereVec(arc.from[0], arc.from[1], radius)
              const b3 = latLngToSphereVec(arc.to[0], arc.to[1], radius)
              const pa = projectWorldPoint(a3, tmpFrom)
              const pb = projectWorldPoint(b3, tmpTo)
              if (pa.camZ < -0.1 && pb.camZ < -0.1) continue

              const mx = (a3[0] + b3[0]) * 0.5
              const my = (a3[1] + b3[1]) * 0.5
              const mz = (a3[2] + b3[2]) * 0.5
              const len = Math.hypot(mx, my, mz) || 1
              const pm = projectWorldPoint(
                [(mx / len) * radius * 1.32, (my / len) * radius * 1.32, (mz / len) * radius * 1.32],
                tmpMid,
              )

              const col = arc.color ?? resolvedArcColor
              const alpha = Math.max(0.15, Math.min(0.85, (Math.max(pa.camZ, pb.camZ) + 0.35) * 0.9))
              arcSvg += `<path d="M ${pa.x.toFixed(1)} ${pa.y.toFixed(1)} Q ${pm.x.toFixed(1)} ${pm.y.toFixed(1)} ${pb.x.toFixed(1)} ${pb.y.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.5" stroke-opacity="${alpha.toFixed(2)}" />`

              const t = (pulse + i * 0.19) % 1
              const mt = 1 - t
              const px = mt * mt * pa.x + 2 * mt * t * pm.x + t * t * pb.x
              const py = mt * mt * pa.y + 2 * mt * t * pm.y + t * t * pb.y
              arcSvg += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.6" fill="${col}" fill-opacity="${alpha.toFixed(2)}" />`
            }
            arcGroup.innerHTML = arcSvg
          }
        }

        // Sync 3D radial stems + floating avatar/badge marker pins
        const stemGroup = stemGroupRef.current
        let stemSvg = ''
        for (let i = 0; i < markers.length; i++) {
          const m = markers[i]
          const tipRadius = radius + (m.stemHeight ?? pinStemHeight)
          const pSurf = projectWorldPoint(latLngToSphereVec(m.lat, m.lng, radius), tmpSurf)
          const pTip = projectWorldPoint(latLngToSphereVec(m.lat, m.lng, tipRadius), tmpTip)
          const btn = pinRefs.current[i]
          const visible = pSurf.camZ > -0.06
          const opacity = visible ? Math.min(1, (pSurf.camZ + 0.06) / 0.25) : 0
          const depthScale = 0.84 + Math.max(0, pSurf.camZ) * 0.22

          if (visible) {
            const col = m.color ?? resolvedMarkerColor
            stemSvg += `<line x1="${pSurf.x.toFixed(1)}" y1="${pSurf.y.toFixed(1)}" x2="${pTip.x.toFixed(1)}" y2="${pTip.y.toFixed(1)}" stroke="${col}" stroke-width="1.5" stroke-opacity="${(opacity * 0.85).toFixed(2)}" />`
            stemSvg += `<circle cx="${pSurf.x.toFixed(1)}" cy="${pSurf.y.toFixed(1)}" r="2.5" fill="${col}" fill-opacity="${opacity.toFixed(2)}" />`
          }

          if (btn) {
            btn.style.transform = `translate3d(${pTip.x.toFixed(1)}px, ${pTip.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${depthScale.toFixed(3)})`
            btn.style.opacity = opacity.toFixed(2)
            btn.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none'
            btn.style.zIndex = String(Math.round((pSurf.camZ + 1) * 20))
          }
        }
        if (stemGroup) stemGroup.innerHTML = stemSvg

        rafId = requestAnimationFrame(animate)
      }

      rafId = requestAnimationFrame(animate)

      return () => {
        cancelAnimationFrame(rafId)
        ro.disconnect()
      }
    }, [
      preset,
      atmosphereColor,
      autoRotateSpeed,
      markers,
      arcs,
      showArcs,
      pinStemHeight,
      resolvedArcColor,
      resolvedMarkerColor,
    ])

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive) return
      rotRef.current.dragging = true
      rotRef.current.lastX = e.clientX
      rotRef.current.lastY = e.clientY
      e.currentTarget.setPointerCapture?.(e.pointerId)
    }

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive || !rotRef.current.dragging) return
      const dx = e.clientX - rotRef.current.lastX
      const dy = e.clientY - rotRef.current.lastY
      rotRef.current.lastX = e.clientX
      rotRef.current.lastY = e.clientY
      rotRef.current.vx = dx * 0.004
      rotRef.current.vy = dy * 0.004
      rotRef.current.yaw += dx * 0.007
      rotRef.current.pitch = Math.max(
        -0.95,
        Math.min(0.95, rotRef.current.pitch + dy * 0.007),
      )
    }

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive) return
      rotRef.current.dragging = false
      e.currentTarget.releasePointerCapture?.(e.pointerId)
    }

    return (
      <div
        ref={setRefs}
        data-slot="interactive-globe"
        data-variant={resolvedVariant}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={cn(
          interactiveGlobeVariants({ variant: resolvedVariant }),
          interactive ? 'cursor-grab active:cursor-grabbing' : 'cursor-default',
          'min-h-[340px] w-full',
          className,
        )}
        {...props}
      >
        {/* Subtle radial ambient glow behind planet */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.12),transparent_68%)]"
        />

        {/* WebGL 3D Earth Canvas */}
        <canvas
          ref={glCanvasRef}
          aria-label="Interactive 3D globe visualization"
          className="relative z-10 block h-full w-full"
        />

        {/* Crisp 3D-projected great-circle arcs + radial pin stems */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        >
          <g ref={arcGroupRef} />
          <g ref={stemGroupRef} />
        </svg>

        {/* Elevated 3D Floating Pin Badges / Avatars */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {markers.map((marker, idx) => {
            const label = marker.label ?? `${marker.lat.toFixed(1)}°, ${marker.lng.toFixed(1)}°`
            const initials =
              marker.initials ??
              (marker.label ? marker.label.slice(0, 2).toUpperCase() : `P${idx + 1}`)
            const sizePx = marker.size ?? 30
            const borderColor = marker.color ?? resolvedMarkerColor

            return (
              <button
                key={`${marker.lat}-${marker.lng}-${idx}`}
                ref={(el) => {
                  pinRefs.current[idx] = el
                }}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onMarkerClick?.(marker)
                }}
                title={label}
                aria-label={label}
                style={{
                  width: `${sizePx}px`,
                  height: `${sizePx}px`,
                  borderColor,
                }}
                className="group/marker absolute left-0 top-0 rounded-full border-2 bg-zinc-900/95 text-[10px] font-bold text-white shadow-[0_6px_18px_rgba(0,0,0,0.55)] transition-shadow hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                {marker.avatar ? (
                  <img
                    src={marker.avatar}
                    alt={label}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center rounded-full">
                    {initials}
                  </span>
                )}
                {marker.label && (
                  <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-zinc-950/95 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover/marker:opacity-100 group-focus-visible/marker:opacity-100">
                    {marker.label}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {showHud && (
          <div className="pointer-events-none absolute bottom-3 left-3 z-40 flex items-center gap-2 rounded-full border border-white/15 bg-zinc-950/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-mono text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              {markers.length} Nodes · {showArcs ? `${arcs.length} Arcs` : 'Globe'}
            </span>
          </div>
        )}
      </div>
    )
  },
)
InteractiveGlobe.displayName = 'InteractiveGlobe'

export { InteractiveGlobe, interactiveGlobeVariants }
