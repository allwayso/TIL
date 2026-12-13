import MarkdownIt from 'markdown-it';
import katex from '@vscode/markdown-it-katex';
import hljs from 'highlight.js';
import { notes, slugify } from './notes';

const images = import.meta.glob('/img/**/*', { query: '?url', import: 'default', eager: true });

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

function localImage(tag, src) {
  if (/^https?:/.test(src)) return tag;
  const name = decodeURIComponent(src.split('/').pop());
  const url = images['/img/' + name];
  if (url) return tag.replace(src, url);
  const caption = name.replace(/\.[^.]+$/, '').replace(/\.$/, '');
  return '<small>缺图 · ' + md.utils.escapeHtml(caption) + '</small>';
}

export function render(body, transcript = false) {
  const markdown = body.replace(/\[\[(.+?)\]\]/g, wikiLink);
  const html = md.render(markdown).replace(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/gi, localImage);
  if (!transcript) return html;
  return html.replace(/(<li><a [^>]+>\d+:\d+<\/a>) ([^\n]+)/g, '$1 <span lang="en">$2</span>');
}
