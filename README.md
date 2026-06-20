# Portfolio Site - Neobrutalism Design

A modern portfolio website built with **Next.js**, **Tailwind CSS**, **shadcn/ui**, and styled with the bold **Neobrutalism** aesthetic.

## Features

- ⚡ **Next.js 16.2.9** with App Router and TypeScript
- 🎨 **Neobrutalism Design System** - bold borders, bright colors, offset shadows
- 🧩 **shadcn/ui Components** - customizable, accessible UI components
- 🎨 **Tailwind CSS v4** - modern utility-first CSS framework
- 📝 **Sanity CMS Ready** - headless CMS integration structure
- 🔤 **Geist Font** - optimized typography

## Tech Stack

- [Next.js](https://nextjs.org) - React framework for production
- [TypeScript](https://www.typescriptlang.org/) - type safety
- [Tailwind CSS](https://tailwindcss.com/) - utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) - re-usable components
- [Sanity CMS](https://www.sanity.io/) - headless CMS (ready to configure)
- [Radix UI](https://www.radix-ui.com/) - unstyled, accessible UI primitives

## Design Philosophy

This project implements the **Neobrutalism** design style inspired by [neobrutalism.dev](https://www.neobrutalism.dev), featuring:

- **Bold Borders** - thick 3-5px black borders on all components
- **Bright Colors** - saturated yellows, pinks, blues, and greens
- **Offset Shadows** - 4px-8px drop shadows for depth (not blurred)
- **Sharp Corners** - minimal or no border radius
- **High Contrast** - black and white with pops of color
- **Playful Typography** - bold, confident text styles

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. (Optional) Set up Sanity CMS:
   - Create a free account at [sanity.io](https://www.sanity.io/)
   - Create a new project
   - Copy `.env.example` to `.env.local`:
     ```bash
     cp .env.example .env.local
     ```
   - Add your Sanity project ID and dataset to `.env.local`

### Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

The page auto-updates as you edit files in the `app` directory.

### Building for Production

Build the optimized production bundle:

```bash
npm run build
npm start
```

## Project Structure

```
portfolio-site/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page with neobrutalism showcase
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles and neobrutalism theme
├── components/
│   └── ui/                # shadcn/ui components
│       ├── button.tsx     # Neobrutalism-styled button
│       └── card.tsx       # Neobrutalism-styled card
├── lib/
│   ├── utils.ts           # Utility functions (cn helper)
│   └── sanity.ts          # Sanity CMS client config
└── public/                # Static assets
```

## Available Components

### Button
Multiple variants with neobrutalism styling:
- `default` (yellow)
- `pink`
- `blue`
- `green`
- `outline`

Sizes: `sm`, `default`, `lg`, `icon`

### Card
Composable card component with variants:
- `default` (white)
- `yellow`
- `pink`
- `blue`
- `green`

Sub-components: `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`

## Customization

### Adding New Colors

Edit `app/globals.css` to add new neobrutalism color variables:

```css
:root {
  --neo-custom: #YOUR_COLOR;
}

@theme inline {
  --color-neo-custom: var(--neo-custom);
}
```

Then use in Tailwind: `bg-neo-custom`, `text-neo-custom`, etc.

### Creating New Components

Follow the shadcn/ui pattern:
1. Create component in `components/ui/`
2. Use the `cn` utility from `lib/utils.ts`
3. Apply neobrutalism styles: thick borders, offset shadows, sharp corners

## Sanity CMS Integration

The project includes Sanity client configuration in `lib/sanity.ts`. To complete the setup:

1. Install Sanity Studio (optional):
   ```bash
   npm install -g @sanity/cli
   sanity init
   ```

2. Define your content schemas in a `sanity/schemas/` directory

3. Fetch content in your pages:
   ```typescript
   import { sanityClient } from '@/lib/sanity'
   
   const data = await sanityClient.fetch('*[_type == "project"]')
   ```

## Development Notes

- The project uses **Tailwind CSS v4** (latest version)
- Components follow the **shadcn/ui** pattern for copy-paste reusability
- All colors and shadows are CSS variables for easy theming
- TypeScript is configured for strict type checking

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Neobrutalism Design](https://www.neobrutalism.dev)
- [Sanity CMS Docs](https://www.sanity.io/docs)

## License

MIT
