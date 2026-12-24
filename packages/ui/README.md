<div align="center">

# 📦 @vibeuijs/ui

### _The official React package distribution for VibeUIJS components._

[![npm](https://img.shields.io/npm/v/@vibeuijs/ui.svg?style=flat-square&color=black)](https://www.npmjs.com/package/@vibeuijs/ui)
[![typescript](https://img.shields.io/badge/TypeScript-5.x-blue.svg?style=flat-square)](https://www.typescriptlang.org/)
[![tailwind](https://img.shields.io/badge/Tailwind-3.x%20%7C%204.x-38bdf8.svg?style=flat-square)](https://tailwindcss.com/)
[![license](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

<br/>

**[📖 VibeUIJS Documentation](https://vibeuijs.com/)** · **[🧩 110+ Components & Blocks](https://vibeuijs.com/docs/components)** · **[🎨 VibeUIJS Studio](https://vibeuijs.com/studio)**

</div>

---

`@vibeuijs/ui` is the official package distribution of VibeUIJS. It contains **110+ beautiful, highly accessible React components, animations, WebGL background shaders, and blocks** built with **React 19**, **Radix UI**, and **Tailwind CSS v4**, featuring custom styling variants (`glass`, `glow`, `retro`, `cyberpunk`).

## ⚙️ Installation

Install the package and its peer dependencies using your preferred package manager:

```bash
# npm
npm install @vibeuijs/ui lucide-react tailwind-variants

# pnpm
pnpm add @vibeuijs/ui lucide-react tailwind-variants

# yarn
yarn add @vibeuijs/ui lucide-react tailwind-variants
```

---

## 🛠️ Usage Examples

### 1. Standard Imports & Theme Variants

Import components directly from `'@vibeuijs/ui'`:

```tsx
import { Button } from '@vibeuijs/ui'

export default function App() {
  return (
    <div className="flex gap-4">
      {/* VibeUIJS's neon glow button variant */}
      <Button variant="glow">Neon Glow</Button>

      {/* VibeUIJS's retro theme variant */}
      <Button variant="retro">Retro shadows</Button>
    </div>
  )
}
```

### 2. Hybrid API (Simple vs. Composed)

#### Simple Layout (Prototype Fast)

```tsx
import { InputOTP } from '@vibeuijs/ui'

export default function Simple() {
  return <InputOTP length={6} value={otp} onChange={setOtp} />
}
```

#### Composed Layout (Maximum Control)

```tsx
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from '@vibeuijs/ui'

export default function Composed() {
  return (
    <InputOTP maxLength={4} value={otp} onChange={setOtp}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  )
}
```

---

## 🧩 Component Library (119 Registry Items)

- **Forms & Inputs:** Button, Button-Group, Input, Checkbox, Switch, Textarea, Select, Combobox, Multi-Select, Radio-Group, Slider, Date-Picker, InputOTP, Uploader, Form
- **Layout & Structure:** Card, Carousel, Tabs, Breadcrumb, Pagination, Table, Scroll-Area, Separator, Accordion, Collapsible, Layout-Shell, Sidebar
- **Overlays & Dialogs:** Dialog, Alert-Dialog, Sheet, Drawer, Popover, Hover-Card, Tooltip, Dropdown-Menu, Context-Menu, Menubar
- **Feedback & States:** Alert, Badge, Progress, Slider, Toast, Tooltip, Skeleton, Empty, Spinner, Marker, Kbd, Message, Message-Scroller
- **Motion & Typography:** WordRotate, TextGlitch, HyperText, SparklesText, Marquee, TypingAnimation, NumberTicker, AnimatedShinyText, SpinningText, ScrollBasedVelocity, BlurFade, AnimatedGradientText, KineticText, MorphingText, Text3DFlip, VideoText
- **WebGL Background Shaders:** Light-Tunnel, Lightfall, Scanner, Sliced-Waves, Web-Threads
- **Application Blocks:** SaaS Pricing (`pricing-01`), Agile Kanban Board (`kanban-01`), Analytics Dashboard (`dashboard-01`), E-commerce Store (`ecommerce-01`, `ecommerce-02`), AI Chat Workspace (`chat-01`), Modern Authentication (`auth-01`), DeFi Portfolio (`crypto-glass-01`)

---

## 📖 Documentation

Check out the complete component list, variant guides, and API details on the [VibeUIJS Documentation site](https://vibeuijs.com/).

---

## 📄 License

MIT © [VibeUIJS](https://github.com/coderkubedev-ops/VibeUIJS)
