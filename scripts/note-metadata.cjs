const { execFileSync } = require('node:child_process');
const { statSync } = require('node:fs');
const { parse } = require('yaml');

function publicationDate(value, file) {
  if (value != null && value !== '') {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
        !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value) {
      throw new Error('Expected a valid date in YYYY-MM-DD format in ' + file);
    }
    return value;
  }

  // Only notes without an explicit date need Git history.
  try {
    const history = execFileSync('git', [
      '--literal-pathspecs', 'log', '--follow', '--format=%cs', '--', file
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (history) return history.split(/\r?\n/).at(-1);
  } catch {
    console.warn('Git history unavailable for ' + file);
  }
  return statSync(file).mtime.toLocaleDateString('sv-SE', { timeZone: 'Asia/Shanghai' });
}

module.exports = function readMetadata(source, file) {
  const header = source.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?$/m);
  let data = {};
  let body = source;
  if (header?.index === 0) {
    try {
      data = parse(header[1]) ?? {};
    } catch (error) {
      throw new Error('Invalid frontmatter in ' + file + ': ' + error.message);
    }
    body = source.slice(header[0].length);
  }
  return { data, date: publicationDate(data.date, file), body: body.trim() };
};
