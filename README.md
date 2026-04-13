# My Gallery

![App Preview](https://imgix.cosmicjs.com/0e496d10-3715-11f1-965d-31994cf93f78-autopilot-photo-1531123897727-8f129e1688ce-1776069899860.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern photography portfolio built with **Next.js 16** and **Cosmic CMS**. Showcases photo galleries, curated collections, an about section, and client testimonials with a clean, responsive design.

## Features

- 📸 **Photo Gallery** — Browse all photos with category filtering
- 🖼️ **Curated Collections** — Themed photo collections with cover images
- 👤 **About Section** — Photographer bio, portrait, and contact info
- 💬 **Client Testimonials** — Authentic reviews from satisfied clients
- 🎨 **Modern Design** — Clean, minimal aesthetic with smooth animations
- ⚡ **Server-Side Rendering** — Fast loads with Next.js 16 App Router
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop
- 🖼️ **Image Optimization** — Automatic imgix optimization for all images

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69dcacaf927620232a577316&clone_repository=69dcadeb927620232a57736e)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a photography portfolio with photo galleries, collections, an about section, and client testimonials."

### Code Generation Prompt

> "Build a Next.js application for a creative portfolio called 'My Gallery'. The content is managed in Cosmic CMS with the following object types: photos, collections, about, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS for content management
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed
- A [Cosmic](https://www.cosmicjs.com) account with bucket configured

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables:
   ```
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```
4. Run the development server:
   ```bash
   bun dev
   ```

## Cosmic SDK Examples

### Fetching Photos

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: photos } = await cosmic.objects
  .find({ type: 'photos' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Collections with Nested Photos

```typescript
const { objects: collections } = await cosmic.objects
  .find({ type: 'collections' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(2)
```

## Cosmic CMS Integration

This app uses 4 Cosmic object types:

| Object Type | Description |
|---|---|
| **Photos** | Individual photographs with metadata (camera, location, category) |
| **Collections** | Curated groups of photos with cover images |
| **About** | Photographer profile information |
| **Testimonials** | Client reviews and quotes |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project on [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Import the project on [Netlify](https://netlify.com)
3. Add environment variables in the Netlify dashboard
4. Set build command to `bun run build` and publish directory to `.next`

<!-- README_END -->