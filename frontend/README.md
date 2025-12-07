# NutriChef Frontend

React + TypeScript + Vite single‑page app for the NutriChef recipe and nutrition experience.

It consumes the NutriChef backend API to provide search, recipe detail, and ingredient‑exclusion flows.

## Tech Stack

- React 19 + TypeScript
- Vite
- Redux Toolkit + RTK Query
- React Router v7
- Tailwind CSS
- Jest + React Testing Library

## How to Run (Locally)

From the repo root:

```bash
cd frontend

# Install dependencies (first time)
yarn install

# Start dev server
yarn dev
```

The app will be available at `http://localhost:5173`.

By default it expects the backend at `http://localhost:8080` (via `VITE_API_BASE_URL`).

## Scripts

```bash
yarn dev           # Start Vite dev server
yarn build         # Type-check and build for production
yarn preview       # Preview built app
yarn test          # Run Jest test suite
yarn test:watch    # Jest in watch mode
yarn test:coverage # Coverage report
yarn test:update   # Update Jest snapshots
yarn lint          # ESLint
yarn lint:fix      # ESLint with auto-fix
yarn clean         # Clean build artifacts
```

## Environment

The frontend reads its API base URL from `VITE_API_BASE_URL`:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

When using Docker Compose this is injected automatically.  
In pure local development you can set it via `.env` file in `frontend/` or your shell environment.

## Project Structure

```text
frontend/
├── src/
│   ├── app/
│   │   ├── config/     # API, routes
│   │   ├── store.ts    # Redux store
│   │   └── routes.tsx  # Top-level routes
│   ├── features/
│   │   ├── recipes/    # Search, detail, slices, components
│   │   └── ui/         # Global UI slice
│   └── shared/
│       ├── components/ # Layout, feedback, boundaries, pages
│       ├── utils/      # Helpers (error utils, sanitizers, etc.)
│       ├── hooks/      # Reusable hooks
│       └── services/   # Error logger
├── jest.config.js
├── vite.config.ts
└── tailwind.config.js
```

## Testing

```bash
cd frontend
yarn test          # Run all tests once
yarn test:watch    # Watch mode
yarn test:coverage # Coverage report (see coverage/lcov-report)
```


