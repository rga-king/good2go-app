# GitHub Copilot Instructions — good2go-app

This project is a Vite-powered React 18 single-page application using client-side local persistence.

---

## 1. Quick Commands
- **Dev:** `npm run dev`
- **Build & Preview:** `npm run build` | `npm run preview`
- **Lint:** `npm run lint`

---

## 2. Tech Stack & Architecture
- **Framework:** React 18 (JSX) bundled with Vite.
- **State Management:** **Zustand** with `persist` middleware for `localStorage`. No backend/API layer exists; all persistence is client-side.
- **Styling:** Global CSS in `src/css/index.css`.

---

## 3. Code Conventions & File Patterns

### File Naming
- `.jsx` for React components in `src/components/` using **PascalCase** filenames (e.g., `MyComponent.jsx`).
- `.js` for stores (`src/stores/`) and utility functions (`src/lib/`).

### React & Components
- Use **functional components** with named/default exports.
- `react/prop-types` is disabled; write clean, self-documenting prop signatures.

### Zustand Stores
- Export custom hooks with the naming pattern: `export const useXxxStore = create(...)`.
- Immutable state updates inside `set((state) => ({ ... }))`.
- When adding persistent state, supply a clear `name` key for local storage.

### Testing Standard (When Adding New Features)
- Although tests are not yet configured, write pure, decoupled functions in `src/lib/` and modular components to ensure future unit testing (e.g., with Vitest / React Testing Library) is straightforward.