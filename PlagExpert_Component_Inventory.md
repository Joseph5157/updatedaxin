# PlagExpert Component Inventory
# Nuxt 4 + @nuxt/ui v4 + Tailwind CSS v4
# Generated: 2026-04-26

---

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Config Files](#config-files)
3. [Data Layer (Composables)](#data-layer-composables)
4. [UI Wrapper Components](#ui-wrapper-components)
5. [Layout Components](#layout-components)
6. [Section Components](#section-components)
7. [Shared/Reusable Components](#sharedreusable-components)
8. [Page Components](#page-components)
9. [Animation & Effects](#animation--effects)
10. [External Dependencies](#external-dependencies)
11. [Icon Reference](#icon-reference)
12. [Color Tokens](#color-tokens)

---

## Architecture Overview

```
plagexpert-nuxt/
├── app.vue                          # Root app wrapper (UApp + NuxtLayout)
├── nuxt.config.ts                   # Nuxt configuration
├── app.config.ts                    # Nuxt UI theme configuration
├── tailwind.config.ts               # Tailwind v4 configuration
├── components.json                  # shadcn-vue aliases
│
├── .nuxt/                           # Generated (gitignored)
├── .output/                         # Build output (gitignored)
├── node_modules/                    # Dependencies (gitignored)
│
├── assets/
│   ├── css/
│   │   └── main.css                 # Global styles, Tailwind imports
│   ├── images/                      # Static images, logos
│   └── fonts/                       # Local font files (if any)
│
├── components/                      # Auto-registered (pathPrefix: false)
│   ├── ui/                          # @nuxt/ui wrapper components
│   ├── sections/                    # Page section components
│   └── shared/                      # Reusable shared components
│
├── composables/                     # Auto-imported Vue composables
│
├── layouts/
│   └── default.vue                  # Default page layout
│
├── pages/                           # File-based routing
│   ├── index.vue                    # Landing page
│   ├── pricing.vue                  # Dedicated pricing page
│   ├── contact.vue                  # Contact form page
│   ├── privacy.vue                  # Privacy policy
│   └── terms.vue                    # Terms of service
│
├── stores/                          # Pinia stores
│   ├── cart.ts                      # Cart/pricing state
│   └── user.ts                      # User session state
│
├── server/                          # Nitro server routes
│   └── api/                         # API endpoints
│
├── public/                          # Static files
│   ├── favicon.ico
│   ├── robots.txt
│   └── images/
│
├── lib/                             # Utility functions
│   └── utils.ts                     # Helper functions
│
├── types/                           # Global TypeScript types
│   └── index.ts                     # Shared interfaces
│
├── nuxt.config.ts
├── app.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Config Files

### nuxt.config.ts
**Purpose:** Main Nuxt configuration
**Key Settings:**
- `modules`: @nuxt/ui, @nuxt/fonts, @nuxt/icon, @nuxt/image, @nuxt/color-mode, @nuxtseo/module, @pinia/nuxt, @vueuse/nuxt
- `css`: ~/assets/css/main.css
- `colorMode`: preference: 'light', fallback: 'light', classSuffix: ''
- `fonts`: Inter, Playfair Display
- `site`: url, name, description
- `nitro`: prerender routes

### app.config.ts
**Purpose:** Nuxt UI v4 theme configuration
**Key Settings:**
- `ui.colors.primary`: blue
- `ui.colors.neutral`: slate
- `ui.colors.success`: emerald
- `ui.colors.warning`: amber
- `ui.colors.danger`: rose
- `ui.button.default.size`: md
- `ui.button.default.loadingIcon`: i-lucide-loader-2

### tailwind.config.ts
**Purpose:** Tailwind CSS v4 configuration
**Key Settings:**
- Content paths for components, pages, layouts
- Custom colors mapped to CSS variables
- Font families: Inter, Playfair Display
- Custom animations: pulse-ring, fade-up, slide-in

### components.json
**Purpose:** shadcn-vue style aliases
**Key Settings:**
- `ui`: @/components/ui
- `utils`: @/lib/utils

---

## Data Layer (Composables)

### useServices.ts
**Purpose:** Service cards data
**Exports:**
```typescript
interface Service {
  id: string
  title: string
  description: string
  icon: string        // Lucide icon name (i-lucide-*)
  href?: string
}

function useServices(): Ref<Service[]>
```
**Data:** 6 services (Turnitin, Drillbit, AI Detection, Paraphrasing, References, Journal)

### usePricing.ts
**Purpose:** Pricing plans data
**Exports:**
```typescript
interface PricingPlan {
  id: string
  title: string
  description: string
  price: string
  cycle: string
  popular?: boolean
  features: string[]
  ctaText: string
  ctaLink: string
}

interface PricingData {
  turnitin: PricingPlan[]
  drillbit: PricingPlan[]
}

function usePricing(): { plans: Ref<PricingData>, activeTab: Ref<'turnitin' | 'drillbit'> }
```
**Data:** 5 plans per tab (Basic, Standard, Student, Department, Enterprise)

### useTestimonials.ts
**Purpose:** Testimonial carousel data
**Exports:**
```typescript
interface Testimonial {
  id: string
  quote: string
  name: string
  initials: string
  role: string
  rating: number
  avatar?: string
}

function useTestimonials(): Ref<Testimonial[]>
```
**Data:** 3+ testimonials

### useFAQ.ts
**Purpose:** FAQ accordion data
**Exports:**
```typescript
interface FAQItem {
  id: string
  question: string
  answer: string
}

function useFAQ(): Ref<FAQItem[]>
```
**Data:** 6 questions

### usePersonas.ts
**Purpose:** User persona cards data
**Exports:**
```typescript
interface Persona {
  id: string
  title: string
  description: string
  icon: string
  popularPlan: string
  metricLabel: string
  metric: string
  tags: string[]
}

function usePersonas(): Ref<Persona[]>
```
**Data:** 5 personas (PhD, PG, Faculty, Journal, Departments)

### useStats.ts
**Purpose:** Hero statistics data
**Exports:**
```typescript
interface Stat {
  value: string
  label: string
  icon?: string
}

function useStats(): Ref<Stat[]>
function useLiveCounter(): { count: Ref<number>, start: () => void, stop: () => void }
```
**Data:** 4 stats (clients, rating, delivery, confidentiality)

### useScrollAnimation.ts
**Purpose:** Shared scroll-triggered animation composable
**Exports:**
```typescript
function useScrollAnimation(options?: {
  threshold?: number
  rootMargin?: string
}): {
  isVisible: Ref<boolean>
  elRef: Ref<HTMLElement | null>
}

function useStaggerAnimation(itemCount: number, baseDelay?: number): {
  getDelay: (index: number) => number
}
```

---

## UI Wrapper Components

### UPageHero.vue
**Location:** components/ui/UPageHero.vue
**Wraps:** @nuxt/ui UPageHero
**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| headline | string | undefined | Top badge text |
| title | string | undefined | Main heading |
| description | string | undefined | Subtitle text |
| links | Array | [] | CTA buttons config |
| ui | Object | {} | Style overrides |

**Slots:**
- `headline` — Top badge area
- `title` — Main heading (supports HTML)
- `description` — Subtitle
- `links` — CTA buttons row
- `top` — Above headline (for live counter)
- `bottom` — Below links (for stats bar)

**Usage:** HeroSection

---

### UPageSection.vue
**Location:** components/ui/UPageSection.vue
**Wraps:** @nuxt/ui UPageSection
**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| headline | string | undefined | Section label |
| title | string | undefined | Section heading |
| description | string | undefined | Section subtitle |
| orientation | string | 'vertical' | 'vertical' or 'horizontal' |
| class | string | undefined | Additional classes |
| ui | Object | {} | Style overrides |

**Slots:**
- `headline` — Section label
- `title` — Section heading
- `description` — Section subtitle
- `default` — Main content

**Usage:** All content sections

---

### UPageGrid.vue
**Location:** components/ui/UPageGrid.vue
**Wraps:** @nuxt/ui UPageGrid
**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| columns | number | undefined | Grid columns override |
| gap | string | '6' | Gap size |
| class | string | undefined | Additional classes |

**Slots:**
- `default` — Grid items

**Usage:** ServicesSection, WhoUsesSection

---

### UPageCard.vue
**Location:** components/ui/UPageCard.vue
**Wraps:** @nuxt/ui UPageCard
**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| title | string | undefined | Card title |
| description | string | undefined | Card description |
| icon | string | undefined | Lucide icon name |
| to | string | undefined | Link URL |
| target | string | undefined | Link target |
| ui | Object | {} | Style overrides |

**Slots:**
- `icon` — Custom icon area
- `title` — Custom title
- `description` — Custom description
- `footer` — Card footer

**Usage:** Service cards, persona cards

---

### UPageCTA.vue
**Location:** components/ui/UPageCTA.vue
**Wraps:** @nuxt/ui UPageCTA
**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| title | string | undefined | CTA heading |
| description | string | undefined | CTA subtitle |
| links | Array | [] | Button configs |
| ui | Object | {} | Style overrides |

**Slots:**
- `title` — Custom heading
- `description` — Custom subtitle
- `links` — Custom buttons

**Usage:** FinalCTA section

---

## Layout Components

### AppHeader.vue
**Location:** components/AppHeader.vue
**Type:** Layout
**Dependencies:** UHeader, UNavigationMenu, UButton, UIcon
**Features:**
- Sticky positioning with backdrop blur on scroll
- Logo: shield-check icon + "PlagExpert" text
- Navigation: Services, How It Works, Pricing, FAQ (smooth scroll)
- Right actions: "Pricing" ghost button + "WhatsApp" solid button
- Mobile: hamburger menu with slide-out drawer
- Scroll-aware: hides on scroll down, shows on scroll up

**Props:** None (self-contained)
**Emits:** None

**State:**
- `isScrolled`: boolean — tracks scroll position
- `isVisible`: boolean — controls hide/show
- `mobileMenuOpen`: boolean — mobile drawer state

**Composables used:** useScroll, useWindowSize

---

### AppFooter.vue
**Location:** components/AppFooter.vue
**Type:** Layout
**Dependencies:** UFooter, UButton, UIcon
**Features:**
- Left: Copyright text "© 2026 PlagExpert..."
- Center: Navigation links (About, Pricing, FAQ, Privacy, Terms, Contact)
- Right: WhatsApp icon button
- Responsive: stacks on mobile

**Props:** None
**Emits:** None

---

### AppStickyBar.vue
**Location:** components/AppStickyBar.vue
**Type:** Layout overlay
**Dependencies:** UButton, UIcon, UBadge
**Features:**
- Appears after scrolling past hero (100vh)
- Slides down with transition
- Content: Logo + "Get your report" primary button + "WhatsApp" button
- Backdrop blur, shadow
- Hides when scrolling back to top
- Mobile: simplified (logo hidden, compact buttons)

**Props:** None
**Emits:** None

**State:**
- `isVisible`: boolean

**Composables used:** useScroll, useWindowSize

---

### AppWhatsAppFloat.vue
**Location:** components/AppWhatsAppFloat.vue
**Type:** Floating action button
**Dependencies:** UButton, UIcon, UTooltip
**Features:**
- Fixed position: bottom-right (1.5rem from edges)
- Green background (#25D366 WhatsApp brand)
- message-circle icon
- Continuous pulse ring animation
- Tooltip on hover: "Chat with us"
- Click: opens https://wa.me/YOUR_NUMBER
- Mobile-friendly size (56px touch target)

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| phone | string | required | WhatsApp number |
| message | string | 'Hi PlagExpert!' | Pre-filled message |

**Emits:** None

**Animations:**
- Pulse ring: scale 1→1.5, opacity 0.7→0, 2s infinite
- Hover: scale 1.1, shadow increase

---

## Section Components

### HeroSection.vue
**Location:** components/sections/HeroSection.vue
**Type:** Page section
**Dependencies:** UPageHero, UBadge, UButton, UIcon, LiveCounter
**Features:**
- Live counter badge (pulse dot + animated number)
- Headline badge ("India's No.1...")
- Title with primary-colored word
- Description text
- Dual CTA buttons
- Stats bar (4 columns)
- Background gradient blobs

**Props:** None (uses composables)
**Emits:** None

**Composables used:** useStats, useLiveCounter

**Animations:**
- Stats count-up on mount (2s duration)
- Live counter number morph
- Background blobs subtle float

---

### ProofSection.vue
**Location:** components/sections/ProofSection.vue
**Type:** Page section
**Dependencies:** UPageSection, UBadge, UIcon, UCard
**Features:**
- Live throughput display (activity icon + number)
- Star rating (5 filled amber stars)
- Partner logos/badges row
- Responsive: horizontal on desktop, vertical stack on mobile

**Props:** None
**Emits:** None

**Composables used:** useLiveCounter

---

### ServicesSection.vue
**Location:** components/sections/ServicesSection.vue
**Type:** Page section
**Dependencies:** UPageSection, UPageGrid, UPageCard, UBadge, UButton, UIcon
**Features:**
- Section header with headline, title, description
- 6 service cards in 3x2 grid (1 col mobile, 2 tablet, 3 desktop)
- Each card: icon, title, description, "Private Workflow" badge, "Explore" link
- Hover: lift effect (translateY -4px), shadow increase

**Props:** None
**Emits:** None

**Composables used:** useServices

**Animations:**
- Cards stagger fade-in on scroll
- Hover lift transition

---

### HowItWorks.vue
**Location:** components/sections/HowItWorks.vue
**Type:** Page section
**Dependencies:** UPageSection, UIcon
**Features:**
- 4 steps with horizontal connecting line (hidden mobile)
- Numbered circles: first active (primary), others outlined
- Step title and description
- Responsive: horizontal desktop, vertical mobile

**Props:** None
**Emits:** None

**Data (internal):**
```typescript
const steps = [
  { id: 'choose', title: 'Choose your service', description: '...' },
  { id: 'pay', title: 'Select a plan & pay', description: '...' },
  { id: 'upload', title: 'Upload your document', description: '...' },
  { id: 'receive', title: 'Receive your report', description: '...' }
]
```

**Animations:**
- Steps stagger fade-in
- Active number pulse

---

### TrustZone.vue
**Location:** components/sections/TrustZone.vue
**Type:** Page section
**Dependencies:** UPageSection, UCard, UButton, UIcon
**Features:**
- Dark background (slate-900)
- White text, success-400 accents
- 4 feature cards with icons
- Footer statement + CTA button

**Props:** None
**Emits:** None

**Data (internal):**
```typescript
const features = [
  { icon: 'i-lucide-clock', title: 'Limited retention', description: '...' },
  { icon: 'i-lucide-lock', title: 'End-to-end confidential', description: '...' },
  { icon: 'i-lucide-zap', title: 'Fast & secure processing', description: '...' },
  { icon: 'i-lucide-check-circle', title: 'Verified report handling', description: '...' }
]
```

**Animations:**
- Cards fade in on scroll
- Icon bounce on hover

---

### PricingSection.vue
**Location:** components/sections/PricingSection.vue
**Type:** Page section
**Dependencies:** UPageSection, UButtonGroup, UButton, UPricingCard, UCard, UIcon, UBadge
**Features:**
- Tab toggle: Turnitin Plans | Drillbit Plans
- Smart saving tip banner (amber)
- 5 pricing cards grid (1 mobile, 2 tablet, 3 desktop, 5 large)
- "Most Popular" highlight on Student plan
- Dual CTA per card: Buy Now + Chat

**Props:** None
**Emits:** None

**Composables used:** usePricing

**State:**
- `activeTab`: 'turnitin' | 'drillbit'

**Animations:**
- Tab content crossfade
- Cards stagger in
- Popular card subtle scale

---

### TestimonialsSection.vue
**Location:** components/sections/TestimonialsSection.vue
**Type:** Page section
**Dependencies:** UPageSection, UCarousel, UCard, UAvatar, UIcon
**Features:**
- Auto-scrolling carousel
- 1/2/3 visible cards responsive
- 5-star rating display
- Avatar with initials
- Quote text, name, role
- Dot indicators
- Touch/swipe support

**Props:** None
**Emits:** None

**Composables used:** useTestimonials

**Carousel config:**
- Auto-advance: 5000ms
- Pause on hover
- Loop: true
- Touch: true

---

### WhoUsesSection.vue
**Location:** components/sections/WhoUsesSection.vue
**Type:** Page section
**Dependencies:** UPageSection, UPageGrid, UPageCard, UBadge, UIcon
**Features:**
- 5 persona cards
- Icon, title, description
- Popular plan badge
- Metric highlight with label
- Footer tags

**Props:** None
**Emits:** None

**Composables used:** usePersonas

---

### FAQSection.vue
**Location:** components/sections/FAQSection.vue
**Type:** Page section
**Dependencies:** UPageSection, UAccordion, UIcon
**Features:**
- Single open at a time
- Smooth height transition
- Plus/minus icon swap
- Keyboard accessible
- Deep link support (#faq?question=3)

**Props:** None
**Emits:** None

**Composables used:** useFAQ

**Accordion config:**
- Multiple: false
- Default open: none

---

### FinalCTA.vue
**Location:** components/sections/FinalCTA.vue
**Type:** Page section
**Dependencies:** UPageCTA, UButton, UIcon
**Features:**
- Primary-600 background
- White text
- Two buttons: "View plans" (solid white) + "WhatsApp Us" (outline white)

**Props:** None
**Emits:** None

---

## Shared/Reusable Components

### LiveCounter.vue
**Location:** components/shared/LiveCounter.vue
**Type:** Reusable display
**Dependencies:** UBadge
**Features:**
- Animated number counter
- Green pulse dot
- Random updates within range
- SSR-safe (client-only updates)

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| initial | number | 47 | Starting value |
| min | number | 45 | Minimum value |
| max | number | 52 | Maximum value |
| interval | number | 30000 | Update interval ms |
| label | string | 'Reports delivered in last 30 min' | Text label |

**Emits:** None

**Animations:**
- Number count-up on change (300ms)
- Dot continuous pulse

---

### StepTimeline.vue
**Location:** components/shared/StepTimeline.vue
**Type:** Reusable display
**Dependencies:** UIcon
**Features:**
- Horizontal connecting line (desktop)
- Numbered step circles
- Active state styling
- Title and description per step

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| steps | Step[] | required | Array of step data |
| activeIndex | number | 0 | Currently active step |

```typescript
interface Step {
  id: string
  title: string
  description: string
}
```

**Emits:**
- `update:activeIndex` — when step clicked

---

### PricingCard.vue
**Location:** components/shared/PricingCard.vue
**Type:** Reusable card
**Dependencies:** UCard, UButton, UBadge, UIcon
**Features:**
- Title, description, price display
- Feature list with check icons
- Popular highlight state
- Dual CTA buttons

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| plan | PricingPlan | required | Plan data object |
| highlight | boolean | false | Popular highlight |

**Emits:**
- `buy` — when Buy Now clicked
- `chat` — when Chat clicked

---

### TestimonialCard.vue
**Location:** components/shared/TestimonialCard.vue
**Type:** Reusable card
**Dependencies:** UCard, UAvatar, UIcon
**Features:**
- Quote text
- Star rating
- Avatar with initials
- Name and role

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| testimonial | Testimonial | required | Testimonial data |

**Emits:** None

---

### FeatureCard.vue
**Location:** components/shared/FeatureCard.vue
**Type:** Reusable card
**Dependencies:** UCard, UIcon
**Features:**
- Icon with background
- Title
- Description
- Hover effects

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| icon | string | required | Lucide icon name |
| title | string | required | Feature title |
| description | string | required | Feature description |
| variant | string | 'default' | 'default' or 'dark' |

**Emits:** None

---

### PersonaCard.vue
**Location:** components/shared/PersonaCard.vue
**Type:** Reusable card
**Dependencies:** UPageCard, UBadge, UIcon
**Features:**
- Icon
- Title and description
- Popular plan badge
- Metric display
- Footer tags

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| persona | Persona | required | Persona data |

**Emits:** None

---

### TrustBadge.vue
**Location:** components/shared/TrustBadge.vue
**Type:** Reusable display
**Dependencies:** UBadge, UIcon
**Features:**
- Partner logo/text display
- Grayscale to color hover
- Responsive sizing

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| name | string | required | Partner name |
| icon | string | undefined | Icon name |
| text | string | undefined | Text fallback |

**Emits:** None

---

## Page Components

### index.vue
**Location:** pages/index.vue
**Type:** Landing page
**Layout:** default
**Sections (in order):**
1. HeroSection
2. ProofSection
3. ServicesSection
4. HowItWorks
5. TrustZone
6. PricingSection
7. TestimonialsSection
8. WhoUsesSection
9. FAQSection
10. FinalCTA

**SEO:**
- Title: "PlagExpert - Turnitin & Drillbit Reports | India's #1 Academic Integrity Service"
- Description: "Get plagiarism and AI detection reports with privacy-first workflow. Fast delivery, confidential handling."
- OG image: auto-generated

---

### pricing.vue
**Location:** pages/pricing.vue
**Type:** Dedicated pricing page
**Layout:** default
**Content:**
- Full pricing section (same as landing)
- Detailed plan comparison table
- FAQ specific to pricing
- CTA to contact for enterprise

**SEO:**
- Title: "Pricing - PlagExpert | Simple Plans, Credits Stay Available"
- Schema: Service, Offer

---

### contact.vue
**Location:** pages/contact.vue
**Type:** Contact form page
**Layout:** default
**Dependencies:** UForm, UFormGroup, UInput, USelect, UTextarea, UButton, UToast
**Content:**
- Contact form: Name, Email, University, Service Type, Message
- Form validation: VeeValidate + Zod
- WhatsApp direct link
- Office/contact info cards

**SEO:**
- Title: "Contact PlagExpert - Get Support & Custom Quotes"

---

### privacy.vue
**Location:** pages/privacy.vue
**Type:** Legal page
**Layout:** default
**Content:**
- Full privacy policy text
- Table of contents
- Last updated date

**SEO:**
- Title: "Privacy Policy - PlagExpert"
- Noindex: false (public page)

---

### terms.vue
**Location:** pages/terms.vue
**Type:** Legal page
**Layout:** default
**Content:**
- Full terms of service text
- Table of contents
- Last updated date

**SEO:**
- Title: "Terms of Service - PlagExpert"

---

## Animation & Effects

### Global Animations
| Animation | Implementation | Applied To |
|-----------|---------------|------------|
| Section fade-in | @vueuse/motion v-motion | All sections |
| Stagger children | Custom delay calculation | Cards, steps, features |
| Count-up | @vueuse/integrations useCountUp | Stats, live counter |
| Number morph | Custom transition | LiveCounter updates |
| Scroll progress | useScroll | Optional top bar |

### Component Animations
| Component | Animation | Trigger |
|-----------|-----------|---------|
| HeroSection | Stats count-up | On mount |
| LiveCounter | Number morph | Every 30s |
| Service cards | Lift + shadow | Hover |
| Pricing cards | Scale 1.02 | Hover |
| Trust zone icons | Bounce | Hover |
| WhatsApp FAB | Pulse ring | Continuous |
| Sticky bar | Slide down | Scroll past hero |
| Header | Hide/show | Scroll direction |
| Steps | Stagger fade | Scroll into view |
| Testimonials | Slide | Auto/manual |

### Animation Tokens (tailwind.config.ts)
```typescript
animation: {
  'fade-up': 'fadeUp 0.6s ease-out forwards',
  'slide-in': 'slideIn 0.4s ease-out forwards',
  'pulse-ring': 'pulseRing 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
  'count-up': 'countUp 2s ease-out forwards'
},
keyframes: {
  fadeUp: {
    '0%': { opacity: '0', transform: 'translateY(20px)' },
    '100%': { opacity: '1', transform: 'translateY(0)' }
  },
  slideIn: {
    '0%': { transform: 'translateY(-100%)' },
    '100%': { transform: 'translateY(0)' }
  },
  pulseRing: {
    '0%': { transform: 'scale(1)', opacity: '0.7' },
    '100%': { transform: 'scale(1.5)', opacity: '0' }
  }
}
```

---

## External Dependencies

### Production Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| nuxt | ^4.0.0 | Framework |
| @nuxt/ui | ^3.0.0 | UI components |
| @nuxt/fonts | latest | Font optimization |
| @nuxt/icon | latest | Icon system |
| @nuxt/image | latest | Image optimization |
| @nuxt/color-mode | latest | Color mode (forced light) |
| @nuxtseo/module | latest | SEO suite |
| @pinia/nuxt | latest | State management |
| pinia | latest | State store |
| @vueuse/nuxt | latest | VueUse Nuxt module |
| @vueuse/motion | latest | Animations |
| @vueuse/core | latest | Utilities |
| vee-validate | ^4.0.0 | Form validation |
| @vee-validate/zod | latest | Zod integration |
| zod | ^3.0.0 | Schema validation |
| gsap | ^3.12.0 | Advanced animations |
| @gsap/vue | latest | GSAP Vue plugin |

### Dev Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| typescript | ^5.0.0 | TypeScript |
| @types/node | latest | Node types |
| tailwindcss | ^4.0.0 | CSS framework |
| autoprefixer | latest | CSS prefixing |
| postcss | latest | CSS processing |

---

## Icon Reference

### Lucide Icons Used
| Icon Name | Usage |
|-----------|-------|
| i-lucide-shield-check | Logo, trust badges |
| i-lucide-file-search | Turnitin service |
| i-lucide-scan | Drillbit service |
| i-lucide-bot | AI Detection service |
| i-lucide-pen-tool | Paraphrasing service |
| i-lucide-book-open | References service |
| i-lucide-globe | Journal service |
| i-lucide-star | Ratings (filled) |
| i-lucide-lock | Privacy features |
| i-lucide-clock | Retention feature |
| i-lucide-zap | Fast processing |
| i-lucide-check-circle | Verified handling |
| i-lucide-message-circle | WhatsApp buttons |
| i-lucide-arrow-right | CTA arrows |
| i-lucide-plus | Accordion closed |
| i-lucide-minus | Accordion open |
| i-lucide-activity | Live counter |
| i-lucide-loader-2 | Loading states |
| i-lucide-graduation-cap | PhD persona |
| i-lucide-book-marked | PG persona |
| i-lucide-users | Faculty persona |
| i-lucide-file-text | Journal persona |
| i-lucide-building-2 | Department persona |
| i-lucide-lightbulb | Tip banner |
| i-lucide-menu | Mobile hamburger |
| i-lucide-x | Close buttons |
| i-lucide-chevron-down | Dropdowns |
| i-lucide-send | Form submit |
| i-lucide-phone | Contact |
| i-lucide-mail | Email |
| i-lucide-map-pin | Location |

---

## Color Tokens

### Primary Palette (Blue)
| Token | Hex | Usage |
|-------|-----|-------|
| primary-50 | #eff6ff | Light backgrounds |
| primary-100 | #dbeafe | Gradient blobs |
| primary-200 | #bfdbfe | Hover states |
| primary-500 | #3b82f6 | Default primary |
| primary-600 | #2563eb | Buttons, links |
| primary-700 | #1d4ed8 | Active states |
| primary-900 | #1e3a5f | Dark text |

### Neutral Palette (Slate)
| Token | Hex | Usage |
|-------|-----|-------|
| neutral-50 | #f8fafc | Page background |
| neutral-100 | #f1f5f9 | Card backgrounds |
| neutral-200 | #e2e8f0 | Borders |
| neutral-400 | #94a3b8 | Muted text |
| neutral-600 | #475569 | Body text |
| neutral-900 | #0f172a | Headings |

### Success Palette (Emerald)
| Token | Hex | Usage |
|-------|-----|-------|
| success-50 | #ecfdf5 | Light backgrounds |
| success-100 | #d1fae5 | Badges |
| success-400 | #34d399 | Trust zone accents |
| success-500 | #10b981 | Live indicators |
| success-600 | #059669 | Buttons |

### Warning Palette (Amber)
| Token | Hex | Usage |
|-------|-----|-------|
| warning-50 | #fffbeb | Tip banner bg |
| warning-200 | #fde68a | Borders |
| warning-600 | #d97706 | Text |
| warning-800 | #92400e | Dark text |

### WhatsApp Brand
| Token | Hex | Usage |
|-------|-----|-------|
| whatsapp | #25D366 | FAB background |
| whatsapp-dark | #128C7E | Hover state |

---

## Component Checklist

### Before Development
- [ ] nuxt.config.ts configured
- [ ] app.config.ts theme set
- [ ] tailwind.config.ts custom tokens
- [ ] assets/css/main.css imports
- [ ] All dependencies installed

### During Development
- [ ] Each component has TypeScript types
- [ ] Props have defaults where appropriate
- [ ] Emits are typed
- [ ] Slots are documented
- [ ] Responsive design tested
- [ ] Accessibility (ARIA) verified
- [ ] SSR-safe (no window/document at top level)

### Before Production
- [ ] npm run build passes
- [ ] npm run generate works (if static)
- [ ] All images optimized (NuxtImg)
- [ ] SEO meta on all pages
- [ ] OG images generated
- [ ] Sitemap generated
- [ ] robots.txt configured
- [ ] Analytics added
- [ ] Performance audited (Lighthouse 90+)

---

## Quick Reference: Component → File Mapping

| UI Element | Component File | Nuxt UI Base |
|-----------|---------------|-------------|
| Hero | sections/HeroSection.vue | UPageHero |
| Proof bar | sections/ProofSection.vue | UPageSection |
| Services grid | sections/ServicesSection.vue | UPageGrid + UPageCard |
| Steps | sections/HowItWorks.vue | Custom |
| Trust features | sections/TrustZone.vue | UCard |
| Pricing | sections/PricingSection.vue | UPricingCard |
| Testimonials | sections/TestimonialsSection.vue | UCarousel |
| Personas | sections/WhoUsesSection.vue | UPageGrid + UPageCard |
| FAQ | sections/FAQSection.vue | UAccordion |
| Final CTA | sections/FinalCTA.vue | UPageCTA |
| Header | AppHeader.vue | UHeader |
| Footer | AppFooter.vue | UFooter |
| WhatsApp FAB | AppWhatsAppFloat.vue | UButton |
| Sticky bar | AppStickyBar.vue | UButton |
| Live counter | shared/LiveCounter.vue | UBadge |
| Step timeline | shared/StepTimeline.vue | Custom |
| Pricing card | shared/PricingCard.vue | UCard |
| Testimonial card | shared/TestimonialCard.vue | UCard |
| Feature card | shared/FeatureCard.vue | UCard |
| Persona card | shared/PersonaCard.vue | UPageCard |
| Trust badge | shared/TrustBadge.vue | UBadge |

---

*End of Component Inventory*
*PlagExpert Nuxt 4 Project*
*Last Updated: 2026-04-26*
