# GameDashBoard

**A fast, arcade-styled video-game discovery dashboard — browse, filter, and rank thousands of titles from the RAWG database in one clean interface.**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=61DAFB&labelColor=20232a)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-4-646CFF?logo=vite&logoColor=white)
![Chakra UI](https://img.shields.io/badge/Chakra_UI-2-319795?logo=chakraui&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1-5A29E4?logo=axios&logoColor=white)

Finding your next game shouldn't mean hopping between store pages. GameDashBoard puts the RAWG video-game catalog behind a single responsive dashboard: pick a genre, narrow by platform, sort by rating or release date, or search directly — and get back rich game cards with critic scores in a grid that loads gracefully instead of jumping around. It's built the way a client-facing product should be: typed end to end, resilient to slow networks and missing data, and styled with a cohesive custom theme rather than framework defaults.

## Key Features

- **Genre sidebar** — scannable genre list with image thumbnails and a clear active state, so users always know what they're browsing. Shows skeleton placeholders while genres load.
- **Platform filter** — dropdown of parent platforms (PC, PlayStation, Xbox, and more) fetched live from the RAWG API, with a one-click "All platforms" reset.
- **Six sort orders** — relevance, date added, name, release date, popularity (Metacritic), and average rating, with the active order marked in the menu.
- **Instant search** — navbar search with enter-to-submit and a keyboard hint, feeding the same unified query as the filters.
- **Dynamic page heading** — the H1 recomposes itself from the active platform and genre (e.g. "PC Action Games"), so every filtered view reads like its own page.
- **Rich game cards** — lazy-loaded, bandwidth-friendly cover art with a built-in "no image" fallback, platform icons, a color-coded Metacritic badge (green / amber / red by tier, honest "N/A" when RAWG has no score), and a five-dot community rating.
- **Skeleton loading** — eight card skeletons that mirror the real card geometry exactly, so the grid never shifts when data arrives.
- **Honest empty and error states** — dedicated "No games found" and error views instead of blank screens.
- **Responsive layout** — one to four grid columns depending on viewport, with a sticky filter sidebar on desktop that collapses away on mobile.
- **Color-mode toggle** — Chakra-powered light/dark switch on a dark-first custom arcade theme.

## Tech Stack

| Layer | Technology |
|---|---|
| UI framework | React 18 + TypeScript |
| Build tool | Vite 4 (with `tsc` type-checking in the build step) |
| Component library | Chakra UI v2 (+ Emotion, Framer Motion) |
| HTTP client | Axios with a centralized API client |
| Icons | react-icons |
| Data source | [RAWG Video Games Database API](https://rawg.io/apidocs) |

## Quick Start

```bash
git clone https://github.com/w4seemdev/GameDashBoard.git
cd GameDashBoard
npm install
```

Create a `.env` file in the project root (see `.env.example`) with your RAWG API key — free at [rawg.io/apidocs](https://rawg.io/apidocs):

```
VITE_RAWG_KEY=your_rawg_api_key
```

Then run the dev server:

```bash
npm run dev
```

For a production build (type-checks first, then bundles):

```bash
npm run build
```

## Engineering Highlights

- **One generic data hook powers everything.** Games, genres, and platforms all flow through a single typed hook (`useingData<T>`), so adding a new RAWG endpoint is a one-liner, not a copy-paste.
- **Request cancellation built in.** Every fetch is wired to an `AbortController` that cancels on unmount or query change — rapid filter clicks can never race a stale response over a fresh one.
- **Centralized API client.** A single Axios instance owns the base URL and injects the API key from an environment variable, keeping configuration in exactly one place.
- **Bandwidth-aware images.** RAWG media URLs are rewritten to request 600×400 crops, and card images lazy-load — smaller payloads, faster grids.
- **Zero layout shift.** Loading skeletons share the exact aspect ratio and padding of the finished cards.
- **Design tokens in lock-step.** Chakra semantic tokens mirror the CSS custom properties, so themed components and raw CSS stay visually consistent, down to focus rings and menu styling.

## What This Project Demonstrates

- **Typed React architecture** — generic hooks, typed props and API responses, and a single `GameQuery` state object that keeps every filter in sync.
- **Clean REST integration** — query-param composition, cancellation, and error surfacing against a real third-party API.
- **Deep component-library customization** — custom Chakra theme with semantic tokens, component variants, and a distinctive visual identity rather than stock styling.
- **UX craftsmanship** — skeleton states, empty/error handling, lazy images, keyboard affordances, and accessibility labels (`aria-pressed`, `aria-label`, visible focus rings).
- **Production habits** — environment-based configuration, type-checked builds, and honest handling of missing data (null scores, absent artwork).

---

Built by **Waseem Abu Fares** — [github.com/w4seemdev](https://github.com/w4seemdev)
