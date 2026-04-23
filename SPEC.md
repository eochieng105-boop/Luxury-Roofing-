# Florida State Certified Roofing - Website Specification

## 1. Project Overview
- **Project Name**: Florida State Certified Roofing - Luxury Roofing Website
- **Type**: Single-page commercial website (React + Vite + TypeScript)
- **Core Functionality**: Premium roofing company landing page designed to convert visitors into leads through trust-building, social proof, and clear CTAs
- **Target Users**: Florida homeowners aged 35-65 who value quality, reliability, and professionalism

## 2. Visual & Rendering Specification

### Color Palette
- **Primary (Navy)**: #0A1628 (deep navy blue - trust, authority)
- **Secondary (Gold)**: #C9A962 (warm gold - premium, quality)
- **Accent (Light Gold)**: #E8D5A3 (subtle highlights)
- **Background Light**: #FFFFFF (clean white sections)
- **Background Alt**: #F8F9FA (light gray sections)
- **Text Primary**: #1A1A1A (charcoal)
- **Text Secondary**: #5A6A7A (muted blue-gray)

### Typography
- **Headings**: "Playfair Display" - elegant, bold serif for luxury feel
- **Body**: "Inter" - clean, modern sans-serif for readability
- **Font Weights**: 400 (body), 500 (medium emphasis), 600 (headings), 700 (hero)

### Visual Style
- Luxury construction aesthetic with emphasis on premium homes
- Clean geometric shapes with subtle shadows
- Gold accents used sparingly for premium feel
- Navy backgrounds for authority sections
- High contrast for readability

### Layout Structure
1. Sticky Header (transparent → solid on scroll)
2. Hero Section (full viewport, overlay on background)
3. Social Proof / Trust Section
4. Services Grid (5 services)
5. Why Choose Us (Authority)
6. Process Timeline
7. Before/After Gallery
8. Testimonial Carousel
9. CTA Section (urgency-focused)
10. Footer

## 3. Component Specification

### Header
- Logo (text-based with crown/shield icon)
- Navigation links (Services, About, Reviews, Contact)
- "Call Now" CTA button (gold accent)
- Sticky behavior with glass-morphism on scroll
- Mobile hamburger menu

### Hero Section
- Full viewport height with dark overlay on background image
- Animated headline with typewriter effect (optional, subtle)
- Two CTA buttons: "Get Free Roof Inspection" (primary gold), "Call Now" (outline)
- Scroll indicator animation
- Background: high-quality luxury home roof image (Unsplash)

### Trust Section
- 5.0 star rating badge with "Google Reviews" label
- 10 review count
- 4 key phrases in pill/badge format
- Subtle gradient border

### Services Grid
- 5 cards in responsive grid (3 + 2 layout on desktop, 2 + 2 + 1 on tablet, 1 column mobile)
- Each card: icon, title, description, 3 bullet points
- Hover effect: subtle lift + gold border accent
- Icons: Lucide React icons (Shield, Wrench, CloudRain, Search, Droplets)

### Why Choose Us
- 6 feature cards in 2-column grid (desktop)
- Icon + title + description format
- Navy background with gold accents
- Checkmark icons for scannability

### Process Timeline
- Horizontal timeline on desktop, vertical on mobile
- 4 steps with icons, numbers, and descriptions
- Gold numbered circles connected by line
- Navy section background

### Before/After Gallery
- Grid of 4-6 before/after image pairs
- Luxury homes preferred (Unsplash)
- Hover reveal or slider effect
- Clean frames with subtle shadows

### Testimonials
- Carousel with 4 testimonials
- Quote, author name, location, star rating
- Navigation dots
- Auto-rotate (pause on hover)

### CTA Section
- Full-width dark navy background
- Urgent headline
- Gold CTA button
- Phone number large and prominent
- Subtle pattern overlay

### Footer
- 4-column layout: About, Services, Contact, Areas
- Social media icons
- Certification badges
- Copyright and legal links

## 4. Interaction Specification

### Animations
- Fade-in on scroll (Intersection Observer)
- Subtle parallax on hero background
- Hover transitions on all interactive elements (0.3s ease)
- Smooth scroll to sections on nav click
- Header background transition on scroll

### Interactive Elements
- Mobile menu toggle (slide-in from right)
- Testimonial carousel navigation
- Before/after image reveal on hover
- CTA buttons with hover scale effect

### Performance
- Lazy load images below fold
- Intersection Observer for animation triggers
- Optimized asset loading

## 5. Content Specification

### Hero
- Headline: "Florida's Trusted Roofing Experts – Built on Integrity & Precision"
- Subheadline: "Fast response. Honest pricing. Florida State Certified. Your home deserves nothing less."

### Trust Badges
- "Quick response & next-day repair"
- "Professional and honest"
- "Clear communication with photos/videos"
- "Reliable and high-quality work"

### Services
1. **Roof Repair**: Leak detection, shingle replacement, flashing repair, storm damage
2. **Roof Installation**: Complete re-roofing, new construction, metal roofs, tile roofs
3. **Storm & Wind Damage**: Emergency tarping, insurance claim assistance, wind damage repair
4. **Roof Inspections**: Comprehensive inspection, photo documentation, detailed report
5. **Gutter Installation**: Seamless gutters, gutter guards, repair & maintenance

### Process Steps
1. **Free Inspection**: Schedule online or call – no obligation
2. **Honest Quote**: Detailed estimate with no hidden fees
3. **Fast Scheduling**: Book your job – often within days
4. **Quality Completion**: Final walkthrough and cleanup guaranteed

### Testimonials
1. "They fixed my leak the next day. Incredibly fast response!" – Maria G., Tampa
2. "Professional from start to finish. The crew was respectful and cleaned up perfectly." – James T., Orlando
3. "They found the problem when two other companies couldn't. Honest and thorough." – Sandra R., Jacksonville
4. "Highly recommend to anyone looking for quality work. Premium craftsmanship." – Robert K., Miami

## 6. Technical Specification

### Tech Stack
- React 18 with TypeScript
- Vite for build tooling
- Lucide React for icons
- CSS Modules or styled-components (CSS Modules preferred for performance)

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Image Strategy
- Hero: Unsplash luxury home exterior
- Gallery: Unsplash high-end residential roofs
- Icons: Lucide React (vector, no loading)

## 7. Acceptance Criteria

- [ ] All sections render correctly on desktop, tablet, mobile
- [ ] Sticky header transitions smoothly on scroll
- [ ] All CTAs are functional (scroll to sections or open modal/phone)
- [ ] Testimonial carousel navigates correctly
- [ ] Smooth scroll behavior between sections
- [ ] Animations trigger on scroll without jank
- [ ] Phone number is clickable (tel: link)
- [ ] No console errors
- [ ] Lighthouse performance score > 80
- [ ] All fonts load correctly (Google Fonts)