# JANELIX TECH — Design Direction

## Three stylistic approaches

### Theme Name: Signal Noir

Very Brief Intro: A dark, editorial AI-company interface with electric cyan signal lines, quiet depth, and asymmetric compositions. It feels precise, established, and quietly ambitious rather than flashy.
Probability: 0.07

### Theme Name: Mineral Systems

Very Brief Intro: A light, architectural technology site using warm stone, ink, and cobalt accents with tactile surfaces and structured typography. It communicates stability and craft through restraint.
Probability: 0.03

### Theme Name: Field Notes / Future

Very Brief Intro: A paper-and-screen hybrid inspired by research notebooks, diagrams, and product strategy decks, mixing off-white surfaces with sharp black typography and red-orange annotations. It feels human, curious, and unusually memorable.
Probability: 0.05

## Chosen Approach: Signal Noir

### Design Movement

Contemporary Swiss editorial design fused with premium enterprise SaaS and restrained sci-fi systems graphics.

### Core Principles

1. **Quiet confidence:** Use generous negative space, crisp type hierarchy, and a controlled accent system instead of visual noise.
2. **Signal over decoration:** Every line, node, glow, and label should suggest a system, workflow, or meaningful connection.
3. **Editorial asymmetry:** Compose sections with offset columns, rail labels, and varied card geometry instead of repetitive centered blocks.
4. **Proof through specificity:** Use real service language, named projects, clear states, and honest placeholders instead of invented claims.

### Color Philosophy

The base is near-black navy (#070B12) with cool graphite surfaces to create a dependable enterprise foundation. A signature electric cyan (#65F5D2) acts as a signal color: it marks actions, system states, and moments of possibility. Muted lavender-blue (#9CAAE5) supports diagrams without competing with content, while warm off-white (#F4F7F5) keeps long-form reading comfortable. Gradients remain subtle and atmospheric, never decorative for their own sake.

### Layout Paradigm

A wide, editorial canvas with a persistent left-side brand rail on desktop, offset hero copy, and section headers that behave like instrumentation labels. Content uses asymmetric 7/5 and 5/7 splits, horizontal project shelves, and staggered cards. On mobile, the rail collapses into a compact top bar and the asymmetric rhythm becomes a vertical sequence with preserved labels.

### Signature Elements

- **Signal rail:** Thin cyan rules, small uppercase labels, and live-looking index markers to frame sections.
- **Node field:** A restrained abstract network made from dots, arcs, and small data labels, used only in hero and selected feature moments.
- **Status chips:** Compact monospace tags such as `SYSTEMS / READY` and `PROJECT / 07` to create a product-engineering feel.

### Interaction Philosophy

Interactions should feel like instruments responding, not toys performing. Buttons compress slightly, cards lift by a few pixels, nav states gain a signal line, and project filters update immediately. Focus states are clearly visible. No interaction hides information or depends on hover alone.

### Animation

Use 180–260ms ease-out transitions for controls, subtle 8–14px upward reveals for section entrances, and slow ambient drift only for the hero node field. Stagger grouped cards by 40ms. Do not animate layout dimensions. Respect `prefers-reduced-motion` by disabling ambient movement and entrance transforms.

### Typography System

Use **Space Grotesk** for display headings and **DM Sans** for body copy, with **IBM Plex Mono** for metadata, labels, and system tags. Headlines use tight tracking and occasional italic emphasis; body text stays at a relaxed 1.65 line-height. H1 is clamp(3.5rem, 7vw, 7.4rem), section titles clamp(2.1rem, 4vw, 4.4rem), and metadata is 0.68–0.76rem with generous letter spacing.

### Brand Essence

JANELIX TECH is the technology partner for ambitious teams that need intelligent products built with clarity, care, and momentum — different because it blends applied AI thinking with grounded product engineering.

Personality adjectives: precise, curious, dependable.

### Brand Voice

Headlines are direct, specific, and forward-looking. CTAs sound collaborative and active. Microcopy is concise, calm, and never inflated.

Example lines:

- “Turn the hard part into a working system.”
- “Bring us the idea. We’ll map the path to product.”

### Wordmark & Logo

The mark is a compact monogram built from two interlocking angular `J` strokes, with the inner negative space forming a forward arrow. The wordmark uses a custom-tracked uppercase treatment with a cyan micro-rule underneath, never a default logo lockup.

### Signature Brand Color

**Signal Mint — #65F5D2.** It is unmistakable against the midnight base and reads simultaneously as a technical status light and a human invitation to move forward.

## Implementation reminders

- Every CSS/component/page file should begin with a short comment tying its styling back to Signal Noir.
- Prefer dark navy, graphite, off-white, and Signal Mint; avoid purple gradients and generic dashboard styling.
- No invented URLs, reviews, metrics, awards, client logos, testimonials, or addresses.
- Use clean placeholders for unavailable app screenshots and project links.

## Style Decisions

- The desktop brand rail is now a persistent instrumentation spine with section indices and a vertical systems caption.
- Project visuals use four distinct schematic treatments—grid, rotated lattice, vertical scan field, and node field—instead of one generic icon presentation.
- Brand copy is sharpened toward applied intelligence, document retrieval, workflow systems, and product engineering outcomes.
- The wordmark is reinforced through a compact mark-plus-lockup treatment and recurring mint signal rules.
