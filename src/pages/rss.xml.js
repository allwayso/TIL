import rss from '@astrojs/rss';
import { articles } from '../lib/notes';

export function GET({ site }) {
  return rss({
    title: 'allwayso · Shown Lin',
    description: 'Notes on AI agents, systems, and everyday life.',
    site,
    items: articles.map(note => ({
      title: note.title,
      pubDate: new Date(note.date),
      link: note.href
    })),
  });
}
