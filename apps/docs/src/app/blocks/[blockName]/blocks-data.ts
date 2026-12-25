export const BLOCKS_METADATA: Record<
  string,
  {
    title: string
    description: string
    vibeDeps: string
    category: string
    image: string
  }
> = {
  'dashboard-01': {
    title: 'VibeUIJS Analytics Dashboard',
    description:
      'Analytics dashboard block featuring Total Revenue KPIs, active CPU workload sparkline graphs, sync status cards, and an interactive data table.',
    vibeDeps:
      'sidebar, card, badge, button, input, avatar, table, checkbox, select, dropdown-menu',
    category: 'Dashboard',
    image: '/images/blocks/dashboard-01.png',
  },
  'ecommerce-01': {
    title: 'VibeUIJS E-commerce Store',
    description:
      'Production-ready React e-commerce storefront with search dialogs, wishlist and cart drawers, product sliders, spec listings, and promotional grids.',
    vibeDeps:
      'button, badge, card, input, avatar, sheet, dropdown-menu, dialog, tooltip, blur-fade',
    category: 'E-commerce',
    image: '/images/blocks/ecommerce-01.png',
  },
  'ecommerce-02': {
    title: 'VibeUIJS E-commerce Product Details',
    description:
      'Product details block with thumbnail galleries, variant and cushion selectors, technical specification accordions, and verified customer reviews.',
    vibeDeps:
      'button, badge, card, input, avatar, sheet, dropdown-menu, dialog, tooltip, accordion, blur-fade',
    category: 'E-commerce',
    image: '/images/blocks/ecommerce-02.png',
  },
  'chat-01': {
    title: 'VibeUIJS Chat Assistant',
    description:
      'Responsive AI chat assistant block featuring collapsible sidebars, streaming responses, prompt suggestion cards, file attachments, and feedback.',
    vibeDeps:
      'button, input, scroll-area, sheet, dropdown-menu, dialog, avatar, tooltip, theme-switcher, textarea, badge, card',
    category: 'Chat',
    image: '/images/blocks/chat-01.png',
  },
  'auth-01': {
    title: 'VibeUIJS Modern Authentication',
    description:
      'Complete React authentication block with animated Login, Register, Forgot Password, and Reset Password views in a validated single-page design.',
    vibeDeps: 'button, card, input, checkbox, form, motion',
    category: 'Authentication',
    image: '/images/blocks/auth-01.png',
  },
  'crypto-glass-01': {
    title: 'Liquid Glass Crypto Portfolio',
    description:
      'A premium, glassmorphic portfolio dashboard block featuring asset summaries, interactive transaction tables, asset search, and a vector trend chart.',
    vibeDeps:
      'button, card, input, badge, wallet, table, switch, slider, select',
    category: 'Dashboard',
    image: '/images/blocks/crypto-glass-01.png',
  },
  'pricing-01': {
    title: 'VibeUIJS Modern SaaS Pricing & Tier Matrix',
    description:
      'SaaS pricing and plan comparison block featuring billing toggles, currency switching, interactive checkout drawer, feature matrix, and FAQ accordion.',
    vibeDeps:
      'button, card, badge, switch, input, sheet, accordion, tooltip, table',
    category: 'Pricing',
    image: '/images/blocks/pricing-01.png',
  },
  'kanban-01': {
    title: 'VibeUIJS Interactive Agile Project & Kanban Board',
    description:
      'Agile sprint board block featuring 4 swimlanes, subtask checklists, priority badges, task creation modal, drawer inspector, and sprint analytics.',
    vibeDeps:
      'button, card, badge, avatar, progress, input, textarea, dialog, sheet, dropdown-menu, select, tooltip, tabs, checkbox, separator, form',
    category: 'Project Management',
    image: '/images/blocks/kanban-01.png',
  },
}

export const VALID_BLOCK_SLUGS = [
  'dashboard-01',
  'ecommerce-01',
  'ecommerce-02',
  'chat-01',
  'auth-01',
  'crypto-glass-01',
  'pricing-01',
  'kanban-01',
]
