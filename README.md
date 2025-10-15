# Prime React Table

A small React app that uses PrimeReact DataTable and server-side pagination to display artwork data and demonstrate multi-page selection, including a custom "select N rows" overlay control.

## What this project contains

- A TypeScript React app bootstrapped with Vite.
- `src/components/Table.tsx` — primary DataTable component with:
  - server-side pagination (pagination values come from an API)
  - multi-page selection preserved in-memory while navigating pages
  - a custom header control that opens an overlay to "select N rows" from the current page's global offset
  - merge logic that preserves existing selections on the current page when applying range selections
- `src/services/getArtworks.tsx` — small service that calls the artworks endpoint (used by `App.tsx`).
- `src/App.tsx` — top-level component that fetches paginated data and passes it to the table.

## Key behaviors and implementation notes

- Selections are stored in component state and persist while the component is mounted. There is intentionally no localStorage persistence because this app uses server-side pagination and the requirement is to not persist across refresh.

- Selection storage: currently selection objects are stored as full `ArtworkData` objects. The code takes care to merge and dedupe selections across pages.

  - Tip: converting to ids-only storage is straightforward and recommended for memory/performance; the Table component comments mention this as an improvement.

- Range selection: the "select N rows" control calculates a global range based on the current `offset` and the requested count and selects only items from the currently fetched page that fall within that range.

  - Important: it does NOT fetch additional pages. If you need cross-page range selection you must implement fetching additional pages or a server-side endpoint to perform the selection.

- UX decisions:
  - The overlay is an `OverlayPanel` anchored to a header button and closes after submit.
  - DataTable `selection` receives the current page's row objects so checkboxes render correctly.

## How to run locally

Requirements: Node.js 18+ (or whichever Node you use with Vite) and npm.

From project root (Windows PowerShell):

```powershell
npm install
npm run dev
```

To produce a production build:

```powershell
npm run build
npm run preview
```
