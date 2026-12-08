/**
 * GitHub contribution calendar, fetched once at build time from the public
 * profile page (no token needed). Returns null on any failure so the page
 * can fall back to static content instead of breaking the build.
 */

export type ContribDay = { date: string; level: 0 | 1 | 2 | 3 | 4; count: number };
export type Contributions = { total: number; weeks: ContribDay[][] };

const cache = new Map<string, Promise<Contributions | null>>();

export function getContributions(user: string): Promise<Contributions | null> {
  if (!cache.has(user)) cache.set(user, load(user));
  return cache.get(user)!;
}

async function load(user: string): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parse(await res.text());
  } catch (err) {
    console.warn(`[github] contributions unavailable for ${user}: ${(err as Error).message}`);
    return null;
  }
}

function parse(html: string): Contributions | null {
  // Tooltips carry the per-day count: "3 contributions on December 21st."
  const counts = new Map<string, number>();
  for (const m of html.matchAll(/for="(contribution-day-component-\d+-\d+)"[^>]*>\s*(No|\d+) contributions?/g)) {
    counts.set(m[1], m[2] === "No" ? 0 : Number(m[2]));
  }

  // Cell ids are contribution-day-component-<weekday>-<week>.
  const weeks: ContribDay[][] = [];
  const cell = /data-date="(\d{4}-\d{2}-\d{2})" id="(contribution-day-component-(\d+)-(\d+))" data-level="([0-4])"/g;
  for (const m of html.matchAll(cell)) {
    const [, date, id, row, col, level] = m;
    (weeks[Number(col)] ??= [])[Number(row)] = {
      date,
      level: Number(level) as ContribDay["level"],
      count: counts.get(id) ?? 0,
    };
  }

  const clean = weeks.filter(Boolean).map((w) => w.filter(Boolean));
  if (clean.length < 4) return null;
  const total = clean.flat().reduce((sum, d) => sum + d.count, 0);
  return { total, weeks: clean };
}
