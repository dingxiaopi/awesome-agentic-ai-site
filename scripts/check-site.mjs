import { parse } from 'parse5';
import { globSync, readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

const pages = new Map();
function walk(node, page) {
  if (node.attrs) {
    const attrs = Object.fromEntries(node.attrs.map((a) => [a.name, a.value]));
    if (attrs.id) page.ids.add(attrs.id);
    // GitHub-compatible Markdown may use <a name="…"> as an alternate fragment target.
    if (node.tagName === 'a' && attrs.name) page.names.add(attrs.name);
    if (node.tagName === 'a' && attrs.href) page.links.push(attrs.href);
    if (attrs['data-terms']) {
      for (const term of JSON.parse(attrs['data-terms'])) page.links.push(term.href);
    }
  }
  node.childNodes?.forEach((n) => walk(n, page));
}
for (const file of globSync('dist/**/index.html')) {
  const page = { ids: new Set(), names: new Set(), links: [] };
  walk(parse(readFileSync(file, 'utf8')), page);
  pages.set(file.slice(4, -10), page);
}
const errors = new Set();
for (const [path, page] of pages) {
  const origin = 'https://local.example';
  for (const link of page.links) {
    const url = new URL(link, origin + path);
    if (url.origin !== origin) continue;
    const target = pages.get(url.pathname) ?? pages.get(url.pathname + '/');
    if (!target && !existsSync('dist' + decodeURIComponent(url.pathname))) errors.add(path + ' → ' + link);
    if (target && url.hash) {
      const fragment = decodeURIComponent(url.hash.slice(1));
      if (!target.ids.has(fragment) && !target.names.has(fragment)) errors.add(path + ' → ' + link);
    }
  }
}
for (const [lang, prefix] of [
  ['zh-cn', ''],
  ['zh-tw', '/zh-tw'],
  ['en', '/en'],
]) {
  const docs = JSON.parse(readFileSync('dist/' + lang + '.json', 'utf8'));
  assert(docs.length > 0);
  for (const doc of docs) {
    const page = pages.get(doc.href);
    assert(page && doc.sections.some((s) => s.text), doc.href);
    for (const s of doc.sections) if (s.id && !page.ids.has(s.id)) errors.add(doc.href + '#' + s.id);
  }
  const lessons = pages.get(prefix + '/roadmap/').links.filter((link) => link.startsWith(prefix + '/stages/'));
  const order = lessons.map((x) => x.split('/').at(-2));
  const seven = order.findIndex((s) => s.startsWith('07-m'));
  const advanced = order.findIndex((s) => s.startsWith('07-5-'));
  const eight = order.findIndex((s) => s.startsWith('08-'));
  assert(seven >= 0 && seven < advanced && advanced < eight, lessons.join(' '));
}
assert.equal(errors.size, 0, Array.from(errors).join('\n'));
console.log(
  'Checked ' + pages.size + ' pages, local links, glossary, headings, stage order and localized search indexes.',
);
