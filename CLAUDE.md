# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Dev server on port 8000
npm run build      # Production build (via craco)
npm run lint       # ESLint src/**/*.js
npm run lint:fix   # Auto-fix lint errors
npm run format     # Prettier format src/**/*.js
npm test           # Run tests via craco
```

## Architecture Overview

This is a **Vuexy Admin** React dashboard (Bootstrap 5 starter kit) configured as a business management app (sales, purchases, products, clients, inventory).

### Tech Stack

- **React 18** + React Router v6 (`useRoutes`)
- **Redux Toolkit** (slices, `createAsyncThunk`)
- **Reactstrap** (Bootstrap 5 wrapper) + React Feather icons
- **Axios** for API calls (backend expected at `http://localhost:8090/api/v1/`)
- **React Hook Form** + **Yup** for form validation
- **i18next** with locale files in `public/assets/data/locales/`
- **CASL** for role-based permissions (`src/utility/context/Can.js`)
- CRACO (Create React App override) with path aliases and PostCSS RTL support

### Directory Structure

```
src/
├── @core/          # Core UI framework (layouts, reusable components, SCSS)
├── @fake-db/       # Axios mock adapter for offline/test development
├── views/          # Business domain pages + colocated Redux stores
├── redux/          # Root reducer + global slices (navbar, layout)
├── router/         # React Router config and route definitions
├── layouts/        # Vertical and Horizontal layout wrappers
├── navigation/     # Sidebar/navbar menu item definitions
├── configs/        # themeConfig.js, i18n setup
└── utility/        # Utils.js, custom hooks, contexts
```

### Routing

Routes are defined in `src/router/routes/index.js` and consumed by `src/router/Router.js` via `useRoutes`. Each route object has a `meta.layout` property (`vertical`, `horizontal`, or `blank`). Default layout is vertical sidebar.

### Redux Store Pattern

Each business domain in `views/` has a `store/` subdirectory following this structure:

```
views/[Domain]/store/[feature]/
├── [feature]Api.js       # Raw axios calls
├── [feature]Thunks.js    # createAsyncThunk actions
├── [feature]Slice.js     # createSlice (reducer + initial state)
└── [feature]Selectors.js # Memoized selectors
```

Thunks typically refetch all data after mutations (dispatch `fetchAll()` after add/edit/remove). Errors use `rejectWithValue` with a `{ errors, showError }` shape.

All slices are combined in `src/redux/rootReducer.js`.

### i18n

Translation strings live in `public/assets/data/locales/{en,fr,ma,ar}.json`. When adding new UI text, add keys to all locale files.

### ESLint Config

- No semicolons
- ES6+ strict mode
- Config at `.eslintrc.js`
