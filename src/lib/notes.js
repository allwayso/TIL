import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { parse } from 'yaml';

const sources = import.meta.glob(
  ['/**/*.md', '!/**/README.md', '!/**/node_modules/**', '!/.*/**', '!/dist/**'],
  { eager: true, import: 'default', query: '?raw' }
);

// Preserve existing series URLs and display order. Only frontmatter assigns a note.
const seriesIds = new Map([
  ['After Interview', 'interviews'],
  ['Agent Internals', 'agents'],
  ['CSAPP', 'csapp'],
  ['每日一盘棋', 'go'],
  ['ESP32 Pomodoro', 'esp32'],
]);

function collectionFor(title) {
  if (!title) return null;
  if (!seriesIds.has(title)) {
    const base = slugify(title) || 'series';
    let id = base;
    let suffix = 2;
    while ([...seriesIds.values()].includes(id)) id = base + '-' + suffix++;
    seriesIds.set(title, id);
  }
  return { title, id: seriesIds.get(title) };
}

// Read dates in one Git invocation and fall back to local dates for new drafts.
const dates = new Map();
const movedDates = new Map();
try {
  const history = execFileSync('git', [
    '-c', 'core.quotePath=false', 'log', '--format=%cI', '--name-only', '--', '*.md'
  ], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  let date;
  for (const line of history.split(/\r?\n/)) {
    if (/^\d{4}-\d\d-\d\dT/.test(line) && !line.endsWith('.md')) date = line;
    else if (line.endsWith('.md') && !dates.has(line)) {
      dates.set(line, date);
      // Keep a moved note in its original place in the archive before commit.
      const filename = line.split('/').pop();
      if (!sources['/' + line] && !movedDates.has(filename)) movedDates.set(filename, date);
    }
  }
} catch {
  console.warn('No Git history available, using file timestamps.');
}

function readNote(source, path) {
  const header = source.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?$/m);
  if (!header || header.index !== 0) return { body: source.trim(), tags: [] };
  try {
    const data = parse(header[1]) ?? {};
    const tags = Array.isArray(data.tags) ? data.tags : [data.tags];
    return {
      title: data.title?.trim(),
      collection: collectionFor(data.series?.trim()),
      episode: Number(data.episode) || null,
      tags: tags.filter(tag => typeof tag === 'string' && tag.trim()).map(tag => tag.trim()),
      body: source.slice(header[0].length).trim(),
    };
  } catch (error) {
    throw new Error('Invalid frontmatter in ' + path + ': ' + error.message);
  }
}

export function slugify(value) {
  return value.normalize('NFKC').toLowerCase().replace(/=/g, '-equals-')
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

const slugs = new Set();
export const notes = Object.entries(sources).map(([file, source]) => {
  const path = file.slice(1);
  const name = path.split('/').pop().slice(0, -3);
  const { title, collection, episode, tags, body } = readNote(source, path);
  const date = dates.get(path) || movedDates.get(name + '.md') || statSync(path).mtime.toISOString();
  const transcript = name.startsWith('[transcript]');
  const heading = body.match(/^# +(.+)$/m)?.[1];
  let slug = slugify(name) || 'note';
  if (slugs.has(slug)) slug = slugify(path.slice(0, -3));
  if (slugs.has(slug)) throw new Error('Duplicate note URL for ' + path);
  slugs.add(slug);
  return {
    path, name, date, slug, transcript, collection, episode, tags,
    title: title || heading || name,
    href: '/writing/' + encodeURIComponent(slug) + '/',
    label: collection?.title || tags[0] || 'Notes',
    body: body.replace(/^# +.+\r?\n+/, '').trim(),
  };
}).sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.path.localeCompare(b.path));

export const articles = notes.filter(note => !note.transcript);
export const series = Array.from(seriesIds, ([title, id]) => ({
  title, id,
  articles: articles.filter(note => note.collection?.title === title)
    .sort((a, b) => (a.episode ?? Infinity) - (b.episode ?? Infinity)),
})).filter(item => item.articles.length);

export function formatDate(date, year = true) {
  return new Date(date.slice(0, 10) + 'T00:00:00Z').toLocaleDateString('en-US', {
    timeZone: 'UTC', month: 'short', day: '2-digit', year: year ? 'numeric' : undefined
  });
}
