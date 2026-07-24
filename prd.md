# PRD — PandyaSub Portfolio Website

## 1. Project Overview

**Project/Brand Name:** PandyaSub
**Type:** Personal portfolio website — Software Developer with an additional specialization in QA & Security
**Purpose:** This website serves as the main tool for applying to Software Developer roles (and secondarily QA), showcasing 4 featured projects in detail, with a modern motion-first, elegant, dark-themed visual identity.

---

## 2. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Next.js (App Router)** | SEO-friendly, native route transitions, modern industry standard |
| Styling | **Tailwind CSS** with custom theme config | Fast, consistent, easy to maintain |
| Animation | **Framer Motion** + native **CSS View Transitions API** | Smooth, performant page/section transitions |
| Icons | **Lucide Icons** | Lightweight, consistent |
| Fonts | Google Fonts | Free, easy to load |
| Deployment | Vercel | Native fit for Next.js |

---

## 3. Brand Identity

### 3.1 Name & Navbar
- Brand name in navbar: **PandyaSub**
- Positioned left, styled as a bold wordmark with slightly wide letter-spacing

### 3.2 Color Palette — "Fiery Arctic Midnight"

| Name | Hex | Role |
|---|---|---|
| **Ivory** | `#f6f7eb` | Primary text color on dark background |
| **Fiery Terracotta** | `#e94f37` | Accent color — CTA buttons, highlights, hover states |
| **Gunmetal** | `#393e41` | Primary background (dark theme), with lighter/darker shades for card/section layering |

**Usage mapping:**
- Main background: Gunmetal
- Headings/primary text: Ivory
- Secondary/muted text: Ivory at ~70% opacity
- CTA, hover states, active nav indicator: Fiery Terracotta
- Alternate card/section background: lighter Gunmetal shade (e.g. `#4a5054`)
- Subtle borders/dividers: Ivory at ~10-15% opacity

**Note:** Terracotta is used selectively (CTA, accents, highlights) — not dominant across the page. Target ratio: Gunmetal 60%, Ivory 30%, Terracotta 10%.

### 3.3 Typography
- **Heading font:** bold, modern — Space Grotesk, Clash Display, or General Sans
- **Body font:** clean, readable sans-serif — Inter or Manrope
- **Hierarchy:** exaggerated contrast between large bold headings and small, subtle body text

---

## 4. Animation & Interaction

### 4.1 Page/Section Transitions
- View Transitions API or Framer Motion `AnimatePresence` for smooth page transitions (e.g. Home → Project Detail), 300-500ms fade + slight slide/scale
- Scroll-reveal animation between homepage sections (fade-in + translate-Y on viewport entry via Intersection Observer)

### 4.2 Micro-interactions
- Buttons: subtle "pressable" scale-down (0.97) on click
- Project cards: elevate slightly + soft Terracotta-tinted glow/shadow on hover
- Nav links: underline that grows on hover, rather than appearing instantly

### 4.3 Hero Section — Kinetic Typography
- Staggered text reveal animation on page load (word-by-word or letter-by-letter)

### 4.4 Projects Section
- Thumbnail zoom-in on card hover (scale 1.05, overflow-hidden container)
- Shared element transition from project card thumbnail to detail page hero image where feasible, with a simple fade fallback

### 4.5 Performance Guardrail
- All animations respect `prefers-reduced-motion`
- Animation is treated as enhancement, never at the cost of readability or load performance

---

## 5. Site Architecture (Sitemap)

```
/ (Home — single-page scroll: Hero, About, Skills, Projects preview, Contact)
/projects/jadwalmain
/projects/ngajiyuk
/projects/mindcraft
/projects/kurir-kilat
```

Navbar links to homepage anchor sections (#about, #skills, #projects, #contact); project cards link to individual detail pages.

---

## 6. Page/Section Specs

### 6.1 Navbar
- Sticky/fixed top, backdrop-blur on scroll, solid Gunmetal at top
- Left: "PandyaSub" wordmark
- Right: About, Skills, Projects, Contact
- Mobile: hamburger menu with smooth transition

### 6.2 Hero Section
- ~70-80vh height
- Headline: "Software Developer" with layered/photo-integrated typography treatment
- Subtitle: focus on Software Development with strong interest in QA & Security
- CTAs: "View Projects" (primary) and "Get in Touch" (secondary)

### 6.3 About Section
- Personal introduction covering academic background (Informatics, UII) and career direction (QA & Cybersecurity, long-term goal: SOC Analyst)
- Includes an Education & Certifications sub-section
- Photo with distinct styling from the Hero photo

### 6.4 Skills Section
Two categories, each broken into sub-groups:

**Development**
- Languages: PHP, Kotlin, C#, JavaScript
- Frameworks: Jetpack Compose, Bootstrap 5
- Database & Backend: MySQL, Firebase
- Tools: Git, GitHub, VS Code, Android Studio, Unity

**Testing & Security**
- Methodology: Black Box Testing, White Box Testing, Unit Testing, Integration Testing, Equivalence Partitioning, Boundary Value Analysis
- Practice: Test Case Writing, Bug Reporting
- Tools: Playwright, Postman, K6

### 6.5 Projects Section (Preview)
Grid of 4 project cards (JadwalMain, NgajiYuk, MindCraft, Kurir Kilat), each with thumbnail, tagline, tech stack badges, and Watch Demo / GitHub links. Clicking a card navigates to its detail page.

### 6.6 Project Detail Pages

Shared structure: hero image, Overview, Tech Stack, Key Features, Highlights, Watch Demo & GitHub buttons.

**JadwalMain** *(in development)*
Sports field booking web system with automated & manual QA testing (Black Box Testing, Playwright automation, exploratory security testing).

**NgajiYuk**
Offline-first Android Quran reading habit tracker built with Kotlin, Jetpack Compose, and a Room + Firestore sync architecture.

**MindCraft**
Freemium online learning platform with an AI chatbot (MindBot) for personalized course recommendations, multi-role dashboards, and analytics.

**Kurir Kilat**
2D top-down stealth adventure game built in Unity, developed as a 3-person team project for a Game Development course.

### 6.7 Contact / Footer
Email, LinkedIn, and GitHub links, with a minimal footer line.

---

## 7. Responsive Behavior
- Mobile-first approach
- Navbar collapses to hamburger below `md` breakpoint
- Projects grid: 2 columns desktop, 1 column mobile
- Skills section: 2 columns desktop, stacked mobile
- Minimum 44x44px touch targets

---

## 8. Accessibility & Performance
- WCAG AA color contrast (Ivory on Gunmetal)
- Descriptive `alt` text on all images
- `prefers-reduced-motion` respected
- Lazy-loaded images
- Semantic HTML structure
- Optimized font loading (`font-display: swap`)
