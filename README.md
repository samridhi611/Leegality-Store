# Leegality Frontend Assessment — Product Listing App

## Setup
npm install
npm run dev

## Tech Stack
- React 18 + TypeScript + Vite
- TanStack Query v5 — data fetching, caching, loading/error states
- React Router v6 — routing + URL-based filter state
- Tailwind CSS — styling

## Architecture Decisions
- **URL-synced filters** via useSearchParams — filters persist on back navigation
  natively, and are shareable/bookmarkable
- **TanStack Query** — category results are cached, switching back feels instant
- **Client-side filtering** for price and brand (DummyJSON doesn't support these
  server-side) — documented as a known limitation
- **Separation of concerns** — API layer, hooks, utils and UI components are 
  fully decoupled

## Assumptions
- Brand filtering is client-side only (API limitation)
- Pagination is server-side only when no category is selected
- Brands list is derived from currently visible products

## Improvements Given More Time
- Debounced price inputs to reduce re-renders
- react-window for virtualized list on large catalogs
- Unit tests for filterHelpers.ts (pure functions, easy to test)
- Mobile responsive collapsible filter drawer
- Add to cart functionality 