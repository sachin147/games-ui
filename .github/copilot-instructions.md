# Shisima UI - Copilot Instructions

## Project Overview

**Shisima** is a Next.js React interactive game implementing the East African board game. The project is a React 19 + Next.js 16 application with Tailwind CSS styling and TypeScript for type safety.

## Architecture & Key Patterns

### Game Logic (`app/shisima.tsx`)

- **Board Representation**: 9-position array (indices 0-8), where 8 is the center. Positions 0-7 form an octagon.
  - Initial state: X pieces at positions 0,1,2 (bottom); O pieces at 4,5,6 (top); positions 3,7 empty
- **ADJACENCY Map**: Defines valid moves - each position maps to adjacent positions it can move to
  - Center (8) connects to all outer positions; outer positions connect to neighbors + center
- **WIN_LINES**: Four radial lines `[[0,4,8], [1,5,8], [2,6,8], [3,7,8]]` - winning condition is controlling 3 in a line
- **State Management**: Uses `useState` for board, turn, selected piece, and winner

### Component Structure

- **RootLayout** (`app/layout.tsx`): Sets up Next.js metadata, Geist fonts, Tailwind base styles
- **Home** (`app/page.tsx`): Boilerplate landing page - modify to integrate Shisima game
- **Shisima Component**: Self-contained React component with SVG rendering for the octagonal board

## Development Workflow

### Getting Started

```bash
npm install
npm run dev        # Start dev server at http://localhost:3000
npm run build      # Production build to .next/
npm start          # Serve production build
npm run lint       # Run ESLint
```

## Code Patterns & Conventions

### React/TypeScript Patterns

- **Client Components**: Use `'use client'` directive if adding interactivity beyond Shisima
- **State Updates**: Immutable pattern with array spread `[...board]` before mutations
- **SVG Rendering**: Board visualization uses SVG with dynamically rendered circles and lines from coordinate arrays

### Styling

- **Tailwind CSS (v4)**: Primary styling utility - use className props for responsive design
- **Inline Styles**: Used minimally (e.g., board center positioning `textAlign`, `fontFamily`)
- **CSS Modules**: Available but not currently used; use for component-scoped styles if needed

### TypeScript

- **Strict Mode**: Enabled in tsconfig.json - all values must be properly typed
- **Path Alias**: `@/*` maps to workspace root for cleaner imports
- **Type Conventions**: Inline types preferred for React components (see `RootLayout` children prop pattern)

## Integration Points & Key Files

| File              | Purpose                                                     |
| ----------------- | ----------------------------------------------------------- |
| `package.json`    | 17 dependencies (Next, React, Tailwind) + ESLint dev tools  |
| `tsconfig.json`   | ES2017 target, strict mode, path aliases, Next.js plugin    |
| `next.config.ts`  | Empty config - extend here for future API routes, redirects |
| `app/layout.tsx`  | Root HTML structure, font loading, metadata                 |
| `app/shisima.tsx` | Core game - logic, rendering, piece movement validation     |

## Important Notes for AI Agents

1. **Game Rules**: Movement is only between adjacent positions per ADJACENCY map. Winning requires 3 pieces in a radial line through center.
2. **SVG Coordinate System**: Points array indices must match board array indices (0-8) for piece placement to align with board lines.
3. **Turn-based Flow**: After valid move, switch player unless winner found.
4. **Component Integration**: Shisima is not yet imported in page.tsx - you'll need to add it to display the game.
5. **ESLint**: Uses Next.js recommended config with TypeScript support - run before committing.
6. **Tailwind Setup**: PostCSS v4 configured - ensure updated utilities are available when styling.

## Future Extension Areas

- Add API route for multiplayer/AI opponent (`app/api/moves`)
- State persistence with localStorage or database
- Game history/replay feature
- Difficulty settings for AI opponent
