# AGENTS.md - Snake Game Project Guidelines

## Project Overview

This is a React-based Snake game built with Vite. The project uses vanilla JavaScript/JSX (no TypeScript).

---

## Commands

### Development
```bash
pnpm dev        # Start development server
```

### Build
```bash
pnpm build      # Build for production
pnpm preview    # Preview production build
```

### Linting
```bash
pnpm lint       # Run ESLint on all files
```

### Testing
**No tests are currently configured** for this project. If adding tests, use Vitest or React Testing Library.

---

## Code Style Guidelines

### General
- Use **functional components** with hooks
- Use **ES modules** (import/export)
- Use **2 spaces** for indentation (Vite default)
- No TypeScript - this is a vanilla JavaScript/JSX project

### Imports
- React imports: `import { useState, useEffect } from 'react';`
- Local imports: `import Game from './components/Game'`
- CSS imports: `import './Game.css'`
- Order: React imports → external libs → local imports → CSS imports

### Components
- Export components as default: `export default Game`
- Use PascalCase for component names
- One component per file
- Keep components focused and single-purpose

### State Management
- Use `useState` for local component state
- Use `useCallback` for functions passed as props or used in effects
- Use `useRef` for mutable values that don't trigger re-renders
- Initialize complex state lazily when possible: `useState(() => {...})`

### Event Handlers
- Prefix with handle: `handleClick`, `handleKeyDown`
- Use arrow functions in JSX or bind in constructor
- Call `e.preventDefault()` when needed

### Constants
- Use UPPER_SNAKE_CASE for true constants: `const GRID_SIZE = 20;`
- Define at module level (outside component)

### CSS
- Use CSS Modules or co-located `.css` files: `Game.css` for `Game.jsx`
- Use descriptive class names: `.game-container`, `.snake-head`
- Use flexbox/grid for layout

### Naming Conventions
- Components: PascalCase (`GameBoard`)
- Functions/variables: camelCase (`gameLoop`, `snakePositions`)
- Constants: UPPER_SNAKE_CASE (`GAME_SPEED`)
- Files: kebab-case (`game-board.jsx`)

### Error Handling
- No formal error boundaries yet - add if needed for production
- Validate inputs in functions
- Handle edge cases (empty arrays, invalid coordinates)

### ESLint Rules
- Enabled rules:
  - `no-unused-vars`: Error for unused vars (except those starting with `A-Z_`)
  - React Hooks rules (recommended)
  - React Refresh rules (Vite)
- Follow ESLint config in `eslint.config.js`

---

## Project Structure

```
src/
├── components/
│   ├── Game.jsx      # Main game component
│   └── Game.css      # Game styles
├── App.jsx           # Root component
├── App.css           # Root styles
├── main.jsx          # Entry point
└── index.css         # Global styles
```

---

## Dependencies

- **react** (^19.2.4) - UI library
- **react-dom** (^19.2.4) - React DOM renderer
- **vite** (^8.0.1) - Build tool
- **eslint** + plugins - Linting

---

## Adding Tests

If tests are needed in the future:

1. Install Vitest: `pnpm add -D vitest @testing-library/react jsdom`
2. Add test script: `"test": "vitest"`
3. Create test files alongside components: `Game.test.jsx`
4. Run single test: `pnpm test Game --run`

---

## Common Development Tasks

### Running the app locally
```bash
pnpm dev
```
Opens at http://localhost:5173 by default.

### Building for production
```bash
pnpm build
```
Output goes to `dist/` directory.

### Linting before committing
Always run `pnpm lint` before committing to ensure code quality.

### Adding a new component
1. Create component file in `src/components/`
2. Create co-located CSS file if needed
3. Export as default
4. Import in parent component

---

## File Patterns

### Component files
- One component per file
- Filename matches component name: `Game.jsx` -> `Game` component
- CSS co-located: `Game.jsx` and `Game.css`

### JSX/JS files
- Use `.jsx` for files containing JSX
- Use `.js` for pure JavaScript files

---

## Working with React

### Component structure example
```jsx
import { useState, useEffect } from 'react';
import './ComponentName.css';

const CONSTANT_VALUE = 100;

export default function ComponentName() {
  const [state, setState] = useState(initialValue);

  const handleAction = useCallback(() => {
    // handler code
  }, [dependencies]);

  useEffect(() => {
    // effect code
    return () => cleanup();
  }, [dependencies]);

  return (
    <div className="component-name">
      {/* JSX */}
    </div>
  );
}
```

### Avoid
- Class components (use functional components with hooks)
- Mixing concerns in one file
- Large components - break into smaller pieces
- Direct DOM manipulation (use React state/refs)
