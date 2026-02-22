# Small Post Previewer

Preview how your content looks on social media platforms before you publish. Supports YouTube, LinkedIn, Instagram, and X with realistic mock layouts.

## Features

- **YouTube Preview** — Channel page, search results, and recommended sidebar layouts
- **LinkedIn Preview** — Feed post preview with desktop and mobile views
- **Instagram Preview** — Feed, Reels, and Explore grid layouts
- **Instagram Profile Preview** — Profile grid page with customizable bio, stats, and highlights
- **X (Twitter) Preview** — Timeline feed with text, image, and quote post types
- **Custom Aesthetic** — Create your own color palette or choose from 10 built-in themes
- **Dark / Light Mode** — Toggle between dark and light preview backgrounds
- **Mobile / Desktop** — Switch device sizes to see how posts render on each
- **Shuffle** — Randomize surrounding content positions

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

---

Made by Alin D. Ferenczi @ [Venture Chain](https://venture-chain.com)
