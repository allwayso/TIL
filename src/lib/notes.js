import { readMetadata } from '../../scripts/note-metadata.mjs';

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

export function slugify(value) {
  return value.normalize('NFKC').toLowerCase().replace(/=/g, '-equals-')
    .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}

const slugs = new Set();
export const notes = Object.entries(sources).map(([file, source]) => {
  const path = file.slice(1);
  const name = path.split('/').pop().slice(0, -3);
  const { data, date, body } = readMetadata(source, path);
  const title = data.title?.trim();
  const collection = collectionFor(data.series?.trim());
  const episode = Number(data.episode) || null;
  const tags = (Array.isArray(data.tags) ? data.tags : [data.tags])
    .filter(tag => typeof tag === 'string' && tag.trim()).map(tag => tag.trim());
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
