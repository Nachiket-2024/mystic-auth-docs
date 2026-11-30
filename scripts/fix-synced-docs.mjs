// Reapplies this repo's fixes after docs/ is replaced with mystic-auth's copy.
// Usage: node scripts/fix-synced-docs.mjs <path to a mystic-auth checkout>
import fs from 'node:fs';
import path from 'node:path';

const GITHUB = 'https://github.com/Nachiket-2024/mystic-auth';

const appRepo = process.argv[2];
if (!appRepo || !fs.existsSync(path.join(appRepo, 'docs'))) {
  console.error(
    'Usage: node scripts/fix-synced-docs.mjs <mystic-auth checkout>',
  );
  process.exit(1);
}

const root = path.resolve(import.meta.dirname, '..');
const files = fs
  .readdirSync(path.join(root, 'docs'), { recursive: true })
  .map((f) => path.join(root, 'docs', f))
  .filter((f) => f.endsWith('.md'))
  .sort();

const missing = [];

// Applies `edit` to every line that is not inside a fenced code block
function mapProse(text, edit) {
  let fence = null;
  return text
    .split('\n')
    .map((line) => {
      const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
      if (fence) {
        if (marker?.startsWith(fence)) fence = null;
        return line;
      }
      if (marker) {
        fence = marker;
        return line;
      }
      return edit(line);
    })
    .join('\n');
}

const slugify = (heading) =>
  heading
    .trim()
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '')
    .replace(/ /g, '-');

// Slugs that belong to the page title AND to a later heading with the same text.
// Docusaurus gives the later heading "<slug>-1" and the title has no anchor.
function repeatedTitleSlugs(file) {
  const headings = [];
  mapProse(fs.readFileSync(file, 'utf8'), (line) => {
    const match = line.match(/^(#{1,6})\s+(.*?)\s*$/);
    if (match)
      headings.push({ level: match[1].length, slug: slugify(match[2]) });
    return line;
  });
  const [title, ...rest] = headings;
  if (title?.level !== 1) return new Set();
  return new Set(rest.some((h) => h.slug === title.slug) ? [title.slug] : []);
}

function fixLink(file, url) {
  if (/^([a-z]+:|\/)/i.test(url)) return url;
  const [target, anchor] = url.split('#');
  const resolved = target ? path.resolve(path.dirname(file), target) : file;
  const relative = path.relative(root, resolved).split(path.sep).join('/');

  // Files outside docs/ only exist in the app repo
  if (!relative.startsWith('docs/')) {
    const inApp = path.join(appRepo, relative);
    if (!fs.existsSync(inApp)) {
      missing.push(`${path.relative(root, file)}: ${url}`);
      return url;
    }
    const kind = fs.statSync(inApp).isDirectory() ? 'tree' : 'blob';
    const suffix = anchor ? `#${anchor}` : '';
    return `${GITHUB}/${kind}/main/${relative.replace(/\/$/, '')}${suffix}`;
  }

  // A folder link inside docs/ goes to that folder's README page
  if (target && fs.existsSync(path.join(resolved, 'README.md'))) {
    const suffix = anchor ? `#${anchor}` : '';
    return `${target.replace(/\/$/, '')}/README.md${suffix}`;
  }

  if (anchor && resolved.endsWith('.md') && fs.existsSync(resolved)) {
    if (repeatedTitleSlugs(resolved).has(anchor)) return `${url}-1`;
  }
  return url;
}

function fixLine(file, line) {
  let fixed = line
    // MDX reads "<https://...>" as JSX
    .replace(/<(https?:\/\/[^>\s]+)>/g, '[$1]($1)')
    .replace(/\]\(([^)\s]+)\)/g, (_, url) => `](${fixLink(file, url)})`);

  // An unescaped pipe splits a table cell, even inside a code span
  if (/^\s*\|/.test(fixed)) {
    fixed = fixed.replace(/`[^`]*`/g, (code) =>
      code.replace(/(?<!\\)\|/g, '\\|'),
    );
  }
  return fixed;
}

let changed = 0;
for (const file of files) {
  const before = fs.readFileSync(file, 'utf8');
  const after = mapProse(before, (line) => fixLine(file, line));
  if (after !== before) {
    fs.writeFileSync(file, after);
    changed += 1;
  }
}

// Docusaurus drops numeric prefixes from ids, so "2025-aug" and "2026-aug"
// would both become "aug". The first keeps it; later ones get "aug-<year>".
const ids = new Set();
for (const file of files) {
  const match = path.basename(file, '.md').match(/^(\d{4})-(.+)$/);
  if (!match) continue;
  const [, year, name] = match;
  const key = path.join(path.dirname(file), name);
  if (!ids.has(key)) {
    ids.add(key);
    continue;
  }
  const text = fs.readFileSync(file, 'utf8');
  if (text.startsWith('---\nid:') || text.startsWith('---\r\nid:')) continue;
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const frontMatter = ['---', `id: ${name}-${year}`, '---', '', ''].join(eol);
  fs.writeFileSync(file, frontMatter + text);
  changed += 1;
}

console.log(`Updated ${changed} file(s).`);
if (missing.length > 0) {
  console.error('Links to files that do not exist in mystic-auth:');
  console.error(missing.join('\n'));
  process.exit(1);
}
