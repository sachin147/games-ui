# African Board Games Collection

A Next.js React application featuring four traditional African board games: **Shisima**, **Oware**, **Magic Squares**, and **Butterfly**.

## 🎮 Games Included

### 1. **Shisima** (East Africa)

An ancient geometric strategy game played on an octagonal board.

**Gameplay:**

- Two players (X and O) start at opposite ends
- Move pieces to adjacent positions
- Win by getting three pieces in a straight radial line through the center
- **Board**: 9 positions arranged in an octagon with center point
- **Pieces**: 3 per player, strategically placed to control lines

**Features:**

- Click to select a piece, then click an adjacent position to move
- Color-coded pieces: Blue (X) and Red (O)
- Yellow highlight for selected pieces
- Winner announcement when three-in-a-line is achieved
- Reset button to start a new game

---

### 2. **Oware** (West Africa)

A seed-sowing strategy game also known as Mancala in other regions.

**Gameplay:**

- Each player has 6 pits with 4 seeds each, plus a store
- Players pick a pit and distribute seeds one-by-one around the board
- Get another turn if last seed lands in your store
- Capture opponent seeds when landing in empty pits on your side
- **Win Condition**: Have more seeds in your store when the board is empty
- **Pieces**: 48 seeds total (4 per pit)

**Features:**

- Two board rows (Player 1 bottom, Player 2 top)
- Disabled pits shown with reduced opacity
- Real-time seed count display in stores
- Turn indicator and game status
- Automatic winner determination based on store count
- New Game button to restart

---

### 3. **Magic Squares** (Puzzle Game)

Arrange numbers 1-9 in a 3×3 grid so every row, column, and diagonal sums to 15.

**Gameplay:**

- Place numbers 1-9 in a 3×3 grid
- All rows, columns, and diagonals must sum to 15
- Click a number from the available list, then click a grid cell
- Real-time sum display for rows, columns, and diagonals
- **Solving**: Requires logic and mathematical thinking

**Features:**

- Available numbers highlighted in yellow
- Real-time feedback on current sums
- Move counter tracks your progress
- Undo button to take back moves
- Victory celebration when magic square is complete
- New Game button to try again

---

### 4. **Butterfly** (Mozambique)

A territorial capture game with placement and movement phases.

**Gameplay:**

**Phase 1 - Placement:**

- Each player places 3 pieces on the cross-shaped board
- Alternate turns until all pieces are placed

**Phase 2 - Movement:**

- Move pieces to adjacent connected positions
- Form three in a row (mill) to capture opponent pieces
- Each capture reduces opponent's piece count
- **Win Condition**: Reduce opponent to 1 piece

**Features:**

- Cross/butterfly-shaped board with 14 positions
- Clear phase indicator (Placement vs. Movement)
- Piece count display for both players
- Color-coded: Blue (Player 1), Red (Player 2)
- Yellow highlight for selected pieces
- Automatic winner detection
- New Game button to restart

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install
```

### Running the Application

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

### Building for Production

```bash
# Build the project
npm run build

# Start production server
npm start
```

### Code Quality

```bash
# Run ESLint
npm run lint
```

---

## 🏗️ Project Architecture

### Technology Stack

- **Framework**: Next.js 16 with React 19
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS v4 with PostCSS
- **State Management**: React hooks (useState)
- **UI**: SVG for board rendering + HTML buttons

### Key Files

```
app/
├── page.tsx           # Main game selection menu
├── layout.tsx         # Root layout with fonts and metadata
├── shisima.tsx        # Shisima game component
├── oware.tsx          # Oware game component
├── magicsquares.tsx   # Magic Squares game component
├── butterfly.tsx      # Butterfly game component
└── globals.css        # Global styles
```

### Component Design Patterns

- **Client Components**: All games use `'use client'` for interactivity
- **State Management**: Game state stored in component-level hooks
- **Immutable Updates**: Arrays spread before mutation (`[...board]`)
- **Type Safety**: Full TypeScript typing with no implicit any

---

## 🎯 Game Rules Summary

| Game              | Players | Goal                 | Key Mechanic                |
| ----------------- | ------- | -------------------- | --------------------------- |
| **Shisima**       | 2       | Three-in-a-line      | Strategic piece movement    |
| **Oware**         | 2       | Most seeds in store  | Seed distribution & capture |
| **Magic Squares** | 1       | Sum to 15            | Number placement puzzle     |
| **Butterfly**     | 2       | Reduce opponent to 1 | Mill formation & capture    |

---

## 🔧 Development

### Adding a New Game

1. Create a new component file in `app/`: `app/newgame.tsx`
2. Implement game logic using React hooks
3. Export the component as default
4. Import in `page.tsx`
5. Add button to game selection menu
6. Update type definitions for `selectedGame` state

### Code Style

- **Naming**: camelCase for variables/functions, PascalCase for components
- **Styling**: Inline styles for game-specific UI, Tailwind for layout
- **SVG**: Use for board visualization and piece placement
- **State**: Use `useState` for game state, useCallback for expensive operations (future optimization)

---

## 📱 User Interface

### Game Selection Screen

- Home page displays four game buttons
- Each button has unique color for easy identification
- "Back to Games" button on game screens returns to selection

### Game Screens

- Game title and status information
- Interactive board/puzzle visualization
- Current player/turn indicator
- Game-specific controls (Undo, Reset, etc.)
- Statistics (moves, piece counts, scores)

---

## 🌟 Features

✅ Four fully playable African board games  
✅ TypeScript for type safety  
✅ Responsive design with Tailwind CSS  
✅ Visual feedback for user actions  
✅ Real-time game state updates  
✅ Smooth game transitions  
✅ Comprehensive rules documentation

---

## 🚧 Future Enhancements

- AI opponents for single-player modes
- Multiplayer support with WebSocket
- Game history and replay functionality
- Difficulty settings and tutorials
- Sound effects and animations
- LocalStorage for game persistence
- Mobile-optimized touch controls
- Accessibility improvements (ARIA labels, keyboard navigation)
- Leaderboard functionality
- Game statistics and analytics

---

## 📚 Learning Resources

### Game Origins

- **Shisima**: Traditional East African strategy game
- **Oware**: Ancient West African game, part of the broader Mancala family
- **Magic Squares**: Mathematical puzzle with ancient roots
- **Butterfly**: Traditional Mozambican strategy and capture game

### Further Reading

- [Wikipedia: Shisima](https://en.wikipedia.org/wiki/Shisima)
- [Wikipedia: Oware](https://en.wikipedia.org/wiki/Oware)
- [Wikipedia: Magic Square](https://en.wikipedia.org/wiki/Magic_square)

---

## 📝 License

This project is open source and available for educational and personal use.

---

## 👨‍💻 Development Workflow

### Running Tests (future implementation)

```bash
npm run test
```

### Building

```bash
npm run build
```

### Deployment

The application can be deployed to:

- Vercel (recommended for Next.js)
- Netlify
- AWS
- Any Node.js hosting service

---

## 🤝 Contributing

To contribute new games or improvements:

1. Create a new game component following existing patterns
2. Ensure TypeScript strict mode compliance
3. Test all game flows
4. Update documentation
5. Run ESLint before submitting

---

## 📞 Support

For issues or questions:

1. Check the [.github/copilot-instructions.md](.github/copilot-instructions.md) for AI agent guidance
2. Review game-specific code comments
3. Test in development mode with `npm run dev`

---

**Last Updated**: January 22, 2026  
**Version**: 1.0.0
