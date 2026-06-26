# Maxi Ezek Portfolio

![App Preview](https://imgix.cosmicjs.com/23719220-70f5-11f1-a87f-d72293b1048a-autopilot-photo-1538805060514-97d9cc17730c-1782433358904.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A premium, modern, and fully responsive one-page portfolio website for a licensed Kinesiologist and Physiatrist. Inspired by the elegance and visual hierarchy of Dr.Neuro, this site is reimagined for a sports rehabilitation and musculoskeletal physiotherapy clinic with a calm, professional, evidence-based aesthetic. All content and imagery are managed through [Cosmic](https://www.cosmicjs.com).

## Features

- 🎯 **Premium Hero Section** — Two-column layout with floating information cards and animated CTAs
- 📖 **About Section** — Large editorial typography with animated counters and professional portrait
- 🩺 **Services Grid** — Animated cards with icons, hover micro-interactions
- ⭐ **Why Choose Me** — Premium benefit cards with scroll-triggered reveals
- 🔢 **Treatment Process Timeline** — Animated 4-step process
- 📞 **Contact** — WhatsApp button, Google Maps embed, social links, office hours
- ✨ **Framer Motion Animations** — Smooth scroll-triggered fade-ins and hover effects
- 🧊 **Glass-like Cards** — Subtle, refined, Scandinavian-inspired
- 📱 **Mobile-first & Accessible** — Optimized for all devices and screen readers
- 🚀 **SEO Optimized & Lazy Loaded Images**

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a3dc5cee5c22dc3cbfa9b44&clone_repository=6a3dc6fae5c22dc3cbfa9b9b)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a developer portfolio with projects (including screenshots, tech stack, and live URLs), skills, and work experience.
>
> User instructions: Create a premium, modern, responsive one-page portfolio website for a licensed Kinesiologist and Physiatrist. The design should be inspired by the elegance, spacing, rounded cards and visual hierarchy of Dr.Neuro (drneuro.webflow.io), but adapted to a sports rehabilitation and musculoskeletal physiotherapy clinic. The overall feeling should communicate: "trust, professionalism, evidence-based healthcare, modern medicine, premium private practice". Do NOT create a generic medical template. This must feel like a high-end personal brand website. Color Palette: Primary Color: "#2596BE", Secondary: "White (#FFFFFF)", Accent: "Black (#111111)" "Dark Gray (#444444)" "Light Gray (#F5F7F9)". Typography: Geist. Style: Minimalistic, Premium, Scandinavian inspired, Smooth animations, Modern glass-like cards, Scroll-triggered fade-in animations, Hover animations on cards, Floating CTA buttons, Animated counters, Smooth scrolling, Sticky navigation bar with blur effect. Website Structure: Hero, About Me, Services, Why Choose Me, Treatment Process, Contact, Footer. All text content should come from CosmicJS, Images should also be managed from CosmicJS. Create content models for the web content."

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "maxiezekportfolio". Create a beautiful, modern, responsive design with a homepage and pages for each content type. Technical Requirements: Next.js App Router, TypeScript, TailwindCSS, Framer Motion, Responsive, Accessible, SEO optimized, Lazy loading images, Optimized performance, Mobile-first, Dark animations should be subtle, No unnecessary decorative elements.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with the configured bucket

### Installation

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch site settings
const { object } = await cosmic.objects
  .findOne({ type: 'site-settings', slug: 'site-settings' })
  .depth(1)

// Fetch all services sorted by order
const { objects } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses the following object types from your Cosmic bucket:

- **site-settings** — Global config, hero, contact, footer
- **about-section** — Philosophy and animated stats
- **services** — Treatment services grid
- **benefits** — Why Choose Me cards
- **process-steps** — Treatment process timeline

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — Recommended for Next.js. Set environment variables in the dashboard.
- **Netlify** — Supported with the Next.js runtime.

Set these environment variables in your hosting platform:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->