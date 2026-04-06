# Find Your Poki

A fun little web app that rolls a random Pokémon from the entire Pokédex (all 1,025 of them). Hit the button, watch the slot machine spin through mystery silhouettes, and see which Pokémon you land on — complete with its official artwork, type badges, base stats, height, weight, and more.

## Features

- **Slot machine reveal** — sprites cycle rapidly then ease to a stop before your Pokémon is shown
- **Official artwork** pulled directly from the PokéAPI
- **Type-themed styling** — stat bars and sprite glow adapt to the Pokémon's primary type
- **Full base stats** — HP, Attack, Defense, Sp. Atk, Sp. Def, Speed displayed as animated bars
- **No dependencies beyond React** — all data comes from the free, public PokéAPI

## Tech Stack

| Layer | Technology |
|---|---|
| UI framework | [React 19](https://react.dev) |
| Build tool | [Vite 8](https://vite.dev) |
| Data source | [PokéAPI](https://pokeapi.co) (free, no key required) |
| Styling | Plain CSS with custom properties |
| Language | JavaScript (JSX) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- npm (comes with Node)

### Install & Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output goes to the `dist/` folder and can be served by any static host (Netlify, Vercel, GitHub Pages, etc.).

```bash
# Preview the production build locally
npm run preview
```

## How It Works

1. Clicking **Find a Pokémon** picks a random ID between 1 and 1,025.
2. A `fetch` call is made to `https://pokeapi.co/api/v2/pokemon/{id}` in the background.
3. While the request is in-flight, the slot machine window cycles through random Pokémon sprites using a quadratic ease-out timer — fast at first, slowing to a stop.
4. Once the fetch resolves, the final sprite locks in as the last slot frame, then the full card animates in.

## Project Structure

```
find_your_poki/
├── public/            # Static assets
├── src/
│   ├── App.jsx        # All app logic and layout
│   ├── App.css        # Component styles
│   ├── index.css      # Base/reset styles
│   └── main.jsx       # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Data Source

All Pokémon data is fetched at runtime from [PokéAPI](https://pokeapi.co) — a free, open REST API with no authentication required. Sprite images are served from the [PokeAPI sprites GitHub repository](https://github.com/PokeAPI/sprites).
