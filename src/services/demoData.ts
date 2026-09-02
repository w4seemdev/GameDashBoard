/**
 * Offline demo dataset.
 *
 * WHY THIS EXISTS
 * ---------------
 * api-client reads VITE_RAWG_KEY from the environment. With no key, RAWG
 * answers 401 *without* CORS headers, so the browser blocks the response and
 * the dashboard renders nothing but an error state. That makes the UI
 * impossible to evaluate locally.
 *
 * usingData() falls back to this dataset when a request fails, so the app is
 * always explorable. The moment a real VITE_RAWG_KEY is present the live API
 * succeeds and this data is never touched.
 *
 * Cover art is generated procedurally as inline SVG rather than pointing at
 * media.rawg.io, because guessed CDN hashes 404 and broken images look far
 * worse than deliberate abstract art.
 */

import { Game, Platform } from "../hooks/useData";
import { Genre } from "../hooks/useGenres";

const PLATFORMS: Record<string, Platform> = {
  pc: { id: 1, name: "PC", slug: "pc" },
  playstation: { id: 2, name: "PlayStation", slug: "playstation" },
  xbox: { id: 3, name: "Xbox", slug: "xbox" },
  nintendo: { id: 7, name: "Nintendo", slug: "nintendo" },
  mac: { id: 5, name: "Apple Macintosh", slug: "mac" },
  linux: { id: 6, name: "Linux", slug: "linux" },
};

const p = (...keys: (keyof typeof PLATFORMS)[]) =>
  keys.map((k) => ({ platform: PLATFORMS[k] }));

/* ------------------------------------------------------------------ *
 * Procedural cover art
 * ------------------------------------------------------------------ */

/** Deterministic 32-bit hash so a given title always yields the same art. */
const hash = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

/** Palettes tuned to sit beside the arcade lime without clashing. */
const PALETTES: [string, string, string][] = [
  ["#1b2a4a", "#0d1424", "#4f7cff"],
  ["#3a1b4a", "#160d24", "#b45cff"],
  ["#0f3b36", "#08201d", "#2fd8a8"],
  ["#4a2a1b", "#24140d", "#ff8a3d"],
  ["#4a1b2a", "#240d14", "#ff4d6d"],
  ["#1b3a4a", "#0d1e24", "#38c6e8"],
  ["#2b2b4a", "#131324", "#7d7dff"],
  ["#3f4a1b", "#1f240d", "#c6f24e"],
];

const escapeXml = (s: string) =>
  s.replace(/[<>&'"]/g, (c) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]!)
  );

/**
 * Builds a 600x400 SVG cover: layered gradient, a faint grid, three drifting
 * blobs and the title's initials. Encoded as a data URI so it needs no network.
 */
const cover = (title: string): string => {
  const h = hash(title);
  const [c1, c2, accent] = PALETTES[h % PALETTES.length];
  const angle = h % 360;
  const initials = title
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  const blob = (i: number) => {
    const s = hash(title + i);
    const cx = 60 + (s % 480);
    const cy = 40 + ((s >> 3) % 320);
    const r = 70 + ((s >> 7) % 110);
    const o = 0.1 + ((s >> 11) % 18) / 100;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${accent}" opacity="${o.toFixed(2)}"/>`;
  };

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">` +
    `<defs>` +
    `<linearGradient id="g" gradientTransform="rotate(${angle} 0.5 0.5)">` +
    `<stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>` +
    `</linearGradient>` +
    `<pattern id="p" width="24" height="24" patternUnits="userSpaceOnUse">` +
    `<path d="M24 0H0V24" fill="none" stroke="${accent}" stroke-opacity="0.10" stroke-width="1"/>` +
    `</pattern>` +
    `<filter id="b"><feGaussianBlur stdDeviation="34"/></filter>` +
    `</defs>` +
    `<rect width="600" height="400" fill="url(#g)"/>` +
    `<g filter="url(#b)">${blob(1)}${blob(2)}${blob(3)}</g>` +
    `<rect width="600" height="400" fill="url(#p)"/>` +
    `<text x="42" y="330" font-family="ui-sans-serif,system-ui,sans-serif" font-size="130" ` +
    `font-weight="800" fill="${accent}" fill-opacity="0.30" letter-spacing="-6">${escapeXml(initials)}</text>` +
    `</svg>`;

  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
};

/* ------------------------------------------------------------------ *
 * Dataset
 * ------------------------------------------------------------------ */

interface Seed {
  id: number;
  name: string;
  metacritic: number | null;
  rating: number;
  platforms: { platform: Platform }[];
  genreIds: number[];
  released: string;
}

const SEEDS: Seed[] = [
  { id: 1, name: "Neon Drift Protocol", metacritic: 94, rating: 4.7, platforms: p("pc", "playstation", "xbox"), genreIds: [1, 3], released: "2026-03-14" },
  { id: 2, name: "Hollow Signal", metacritic: 91, rating: 4.5, platforms: p("pc", "nintendo"), genreIds: [3, 5], released: "2025-11-02" },
  { id: 3, name: "Vector Kingdoms", metacritic: 88, rating: 4.3, platforms: p("pc", "mac", "linux"), genreIds: [10, 5], released: "2025-08-21" },
  { id: 4, name: "Ashfall Requiem", metacritic: 96, rating: 4.8, platforms: p("pc", "playstation"), genreIds: [5, 3], released: "2026-01-30" },
  { id: 5, name: "Chrome Harbor", metacritic: 79, rating: 3.9, platforms: p("pc", "xbox"), genreIds: [2, 1], released: "2025-06-11" },
  { id: 6, name: "Starlight Foundry", metacritic: 85, rating: 4.2, platforms: p("pc", "nintendo", "playstation"), genreIds: [10, 14], released: "2025-09-27" },
  { id: 7, name: "Midnight Circuit", metacritic: 72, rating: 3.5, platforms: p("pc"), genreIds: [1, 4], released: "2024-12-05" },
  { id: 8, name: "Verdant Ruin", metacritic: 90, rating: 4.4, platforms: p("playstation", "xbox"), genreIds: [3, 5], released: "2026-02-18" },
  { id: 9, name: "Quantum Bazaar", metacritic: 83, rating: 4.1, platforms: p("pc", "mac"), genreIds: [10, 7], released: "2025-04-09" },
  { id: 10, name: "Ironclad Suburbia", metacritic: 68, rating: 3.2, platforms: p("pc", "xbox"), genreIds: [4, 2], released: "2024-10-22" },
  { id: 11, name: "Aether Wake", metacritic: 92, rating: 4.6, platforms: p("pc", "playstation", "nintendo"), genreIds: [5, 3], released: "2026-04-02" },
  { id: 12, name: "Static Bloom", metacritic: 87, rating: 4.3, platforms: p("pc", "linux"), genreIds: [7, 14], released: "2025-07-15" },
  { id: 13, name: "Cobalt Divide", metacritic: 76, rating: 3.7, platforms: p("xbox", "playstation"), genreIds: [2, 4], released: "2025-02-28" },
  { id: 14, name: "Lantern Season", metacritic: 89, rating: 4.4, platforms: p("nintendo", "pc"), genreIds: [14, 10], released: "2025-12-12" },
  { id: 15, name: "Rust & Rapture", metacritic: 81, rating: 4.0, platforms: p("pc", "xbox", "playstation"), genreIds: [4, 1], released: "2025-05-30" },
  { id: 16, name: "Paper Automata", metacritic: 93, rating: 4.6, platforms: p("pc", "mac", "nintendo"), genreIds: [7, 10], released: "2026-05-08" },
  { id: 17, name: "Deepwater Choir", metacritic: 84, rating: 4.1, platforms: p("pc", "playstation"), genreIds: [3, 5], released: "2025-10-17" },
  { id: 18, name: "Solar Vagrant", metacritic: 70, rating: 3.4, platforms: p("pc"), genreIds: [1, 10], released: "2024-08-03" },
  { id: 19, name: "Glass Cathedral", metacritic: 95, rating: 4.8, platforms: p("pc", "playstation", "xbox"), genreIds: [5, 7], released: "2026-06-20" },
  { id: 20, name: "Tidal Mercenaries", metacritic: 77, rating: 3.8, platforms: p("xbox", "pc"), genreIds: [2, 4], released: "2025-03-06" },
  { id: 21, name: "Fable of Wires", metacritic: 86, rating: 4.2, platforms: p("pc", "nintendo"), genreIds: [7, 3], released: "2025-01-24" },
  { id: 22, name: "Crimson Ledger", metacritic: 74, rating: 3.6, platforms: p("pc", "mac"), genreIds: [10, 14], released: "2024-11-19" },
  { id: 23, name: "Zero Gravity Bazaar", metacritic: 82, rating: 4.0, platforms: p("pc", "linux", "playstation"), genreIds: [1, 10], released: "2025-08-08" },
  { id: 24, name: "The Long Quiet", metacritic: 97, rating: 4.9, platforms: p("pc", "playstation", "xbox", "nintendo"), genreIds: [3, 5], released: "2026-07-01" },
];

export const DEMO_GAMES: (Game & { released: string; genreIds: number[] })[] =
  SEEDS.map((s) => ({
    id: s.id,
    name: s.name,
    background_image: cover(s.name),
    parent_platforms: s.platforms,
    metacritic: s.metacritic,
    rating: s.rating,
    released: s.released,
    genreIds: s.genreIds,
  }));

export const DEMO_GENRES: Genre[] = [
  { id: 1, name: "Racing", image_background: cover("Racing") },
  { id: 2, name: "Shooter", image_background: cover("Shooter") },
  { id: 3, name: "Adventure", image_background: cover("Adventure") },
  { id: 4, name: "Action", image_background: cover("Action") },
  { id: 5, name: "RPG", image_background: cover("RPG") },
  { id: 7, name: "Puzzle", image_background: cover("Puzzle") },
  { id: 10, name: "Strategy", image_background: cover("Strategy") },
  { id: 14, name: "Simulation", image_background: cover("Simulation") },
];

export const DEMO_PLATFORMS: Platform[] = Object.values(PLATFORMS);

/**
 * Returns demo rows for an endpoint, applying the same filters the live API
 * would, so genre/platform/sort/search all still feel real offline.
 * Returns null for endpoints we have no fixture for.
 */
export const getDemoData = (
  endpoint: string,
  params?: Record<string, unknown>
): unknown[] | null => {
  if (endpoint.includes("/genres")) return DEMO_GENRES;
  if (endpoint.includes("/platforms")) return DEMO_PLATFORMS;
  if (!endpoint.includes("/games")) return null;

  let rows = [...DEMO_GAMES];
  const genre = params?.genres;
  const platform = params?.platforms;
  const search = params?.search;
  const ordering = params?.ordering;

  if (genre) rows = rows.filter((g) => g.genreIds.includes(Number(genre)));
  if (platform)
    rows = rows.filter((g) =>
      g.parent_platforms.some((pp) => pp.platform.id === Number(platform))
    );
  if (typeof search === "string" && search.trim()) {
    const q = search.trim().toLowerCase();
    rows = rows.filter((g) => g.name.toLowerCase().includes(q));
  }

  if (typeof ordering === "string" && ordering) {
    const desc = ordering.startsWith("-");
    const field = desc ? ordering.slice(1) : ordering;
    rows.sort((a, b) => {
      let av: number | string;
      let bv: number | string;
      if (field === "name") {
        av = a.name;
        bv = b.name;
      } else if (field === "released") {
        av = a.released;
        bv = b.released;
      } else if (field === "metacritic") {
        av = a.metacritic ?? 0;
        bv = b.metacritic ?? 0;
      } else {
        av = a.rating ?? 0;
        bv = b.rating ?? 0;
      }
      if (av < bv) return desc ? 1 : -1;
      if (av > bv) return desc ? -1 : 1;
      return 0;
    });
  }

  return rows;
};

/** True when no RAWG key is configured, so the UI can say so honestly. */
export const IS_DEMO_MODE = !import.meta.env.VITE_RAWG_KEY;
