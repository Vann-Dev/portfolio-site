# Setup Instructions

## Quick Start

Due to npm cache permission issues in the containerized environment, use this command to install dependencies:

```bash
npm install --cache /tmp/.npm-cache
```

Then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the neobrutalism-styled portfolio.

## Build for Production

```bash
npm run build
npm start
```

## What's Included

- **Next.js 16.2.9** - App Router with TypeScript
- **Tailwind CSS v4** - Neobrutalism theme configured
- **shadcn/ui** - Button and Card components with neobrutalism styling
- **Sanity CMS** - Ready to connect (add credentials to .env.local)

## Neobrutalism Features

All components feature:
- Bold 3px black borders
- Offset shadows (4-8px, no blur)
- Bright color variants (yellow, pink, blue, green)
- Sharp corners and high contrast

See README.md for full documentation.
