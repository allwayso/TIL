import { posix } from 'node:path';
import MarkdownIt from 'markdown-it';
import katex from '@vscode/markdown-it-katex';
import hljs from 'highlight.js';
import { notes, slugify } from './notes';

const images = import.meta.glob(
  [
    '/img/**/*', '/**/*.{png,jpg,jpeg,gif,webp,svg,avif,bmp,ico,apng}',
    '!/**/node_modules/**', '!/.*/**', '!/dist/**', '!/public/**',
  ],
  { query: '?url', import: 'default', eager: true }
);

const md = new MarkdownIt({
  html: true,
  breaks: true,
  linkify: true,
  highlight(code, lang) {
    if (hljs.getLanguage(lang)) return hljs.highlight(code, { language: lang }).value;
    return '';
  },
}).use(katex.default ?? katex);

md.renderer.rules.heading_open = (tokens, index, options, env, renderer) => {
  tokens[index].attrSet('id', slugify(tokens[index + 1].content));
  return renderer.renderToken(tokens, index, options);
};

function wikiLink(_, target) {
  const [location, alias] = target.split('|');
  const [path, heading] = location.split('#');
  const name = path.split('/').pop().replace(/\.md$/, '');
  const match = notes.find(note => note.name === name || note.title === name);
  const text = alias || match?.title || name;
  if (!match) return text;
  const hash = heading ? '#' + slugify(heading) : '';
  return '[' + text + '](' + match.href + hash + ')';
}

function localImage(tag, prefix, src, directory) {
  if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(src)) return tag;
  const file = src.split(/[?#]/, 1)[0];
  let path;
  try {
    path = decodeURIComponent(file);
  } catch {
    path = file; // Raw HTML may contain a literal percent sign.
  }
  const name = posix.basename(path);
  // Prefer the note's own attachment, then try the legacy shared image directory.
  const url = images[posix.resolve(directory, path)] ?? images['/img/' + name];
  if (url) return prefix + url + tag.slice(prefix.length + file.length);
  const caption = name.replace(/\.[^.]+$/, '').replace(/\.$/, '');
  return '<small>缺图 · ' + md.utils.escapeHtml(caption) + '</small>';
}

export function render(note) {
  const directory = posix.dirname('/' + note.path);
  const markdown = note.body.replace(/\[\[(.+?)\]\]/g, wikiLink);
  const html = md.render(markdown).replace(
    /(<img\b[^>]*?\ssrc\s*=\s*(["']))(.*?)\2[^>]*>/gi,
    (tag, prefix, quote, src) => localImage(tag, prefix, src, directory)
  );
  if (!note.transcript) return html;
  return html.replace(/(<li><a [^>]+>\d+:\d+<\/a>) ([^\n]+)/g, '$1 <span lang="en">$2</span>');
}
