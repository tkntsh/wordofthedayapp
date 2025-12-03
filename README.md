# Word of the Day

A beautiful, minimalist Next.js application that helps you expand your vocabulary one word at a time.

![Word of the Day](https://placehold.co/600x400/282e40/f2bbc9?text=Word+of+the+Day)

## Features

- **Daily Discovery**: Fetches a random English word using the Random Word API.
- **Rich Definitions**: Retrieves detailed meanings, phonetics, and examples from the Free Dictionary API.
- **Elegant Design**: Features a modern, glassmorphism-inspired UI with a soothing color palette (Soft Blossom, Lavender Grey, Space Indigo).
- **Responsive**: Fully optimized for mobile, tablet, and desktop devices.
- **Dark Mode**: Automatically adapts to your system's color scheme.
- **Interactive**: "Generate New Word" functionality with smooth loading states.

## Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Fonts**: Inter & Playfair Display (via Google Fonts)
- **APIs**:
  - [Random Word API](https://random-word-api.herokuapp.com/)
  - [Free Dictionary API](https://dictionaryapi.dev/)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

For detailed deployment instructions, please refer to [DEPLOYMENT.md](./DEPLOYMENT.md).

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.
