# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install        # Install dependencies
npm run dev        # Start dev server (Vite)
npm run build      # Production build
npm run preview    # Preview production build locally
```

There is no test runner configured in this project.

## Architecture

### Entry Point & Routing
- `src/main.jsx` — mounts React, wraps app with `BrowserRouter` and `ThemeProvider`
- `src/App.jsx` — imports global CSS and Chart.js config, defines routes
- Currently a single route: `/` → `Dashboard` page
- Add new pages in `src/pages/` and register routes in `App.jsx`

### Layout Structure
`Dashboard.jsx` composes the full page: `Sidebar` + `Header` + `main content` + `Banner`. The sidebar collapse state (`sidebarOpen`) lives in `Dashboard` and is passed down as props. All dashboard cards live in `src/partials/dashboard/` and are imported directly into `Dashboard.jsx`.

### Dark Mode / Theming
- `src/utils/ThemeContext.jsx` provides `ThemeProvider` and `useThemeProvider()` hook
- Theme (`'light'` | `'dark'`) is persisted to `localStorage`
- Toggling adds/removes the `dark` class on `<html>` — Tailwind's dark variant works from this
- `index.html` has an inline script that applies the stored theme before React hydrates (prevents flash)
- When toggling, `**:transition-none!` is briefly added to `<html>` to suppress transition flicker

### Tailwind CSS v4
- No `tailwind.config.js` — configuration is entirely in `src/css/style.css` using `@theme {}`
- Custom CSS variables (e.g. `--color-violet-500`) are defined there and consumed by both Tailwind classes and Chart.js via `getCssVariable()` in `src/utils/Utils.js`
- Custom variants: `dark` and `sidebar-expanded` (used for sidebar expand/collapse transitions)
- PostCSS is configured via `postcss.config.cjs` using `@tailwindcss/postcss`

### Charts (Chart.js)
- Global Chart.js defaults are set once in `src/charts/ChartjsConfig.jsx`, which is imported in `App.jsx`
- Each chart component (`src/charts/`) accepts `data`, `width`, `height` props and manages its own Chart.js instance via `useRef`
- Charts respond to theme changes: each chart component uses `useThemeProvider()` and updates colors when the theme switches
- Use `getCssVariable()` from `src/utils/Utils.js` to read CSS custom properties for chart colors
- Use `chartAreaGradient()` from `ChartjsConfig.jsx` for gradient fills on line charts
- `adjustColorOpacity()` in `Utils.js` handles hex, hsl, and oklch color formats

### Utility Conventions
- `src/utils/Transition.jsx` — wraps `react-transition-group` for dropdown/modal animations; used by all dropdown components
- `src/lib/utils.ts` — exports `cn()` (clsx + tailwind-merge) for conditional class merging
- Card shell style: `bg-white dark:bg-gray-800 shadow-xs rounded-xl`
- Percentage badge style: `text-green-700 bg-green-500/20 rounded-full px-1.5` (positive) / `text-red-700 bg-red-500/20` (negative)
- Label style: `text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase`
