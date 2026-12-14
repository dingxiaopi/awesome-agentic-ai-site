import { parseFragment, type DefaultTreeAdapterMap } from 'parse5';
import { getSearchData } from '../lib/content';
import { LANG_CONFIG, type SiteLang } from '../lib/i18n';

export function getStaticPaths() {
  return Object.keys(LANG_CONFIG).map((lang) => ({ params: { lang } }));
}

// Index rendered text so anchors, tables and collapsed material match the page.
function sections(html: string) {
  const result = [{ id: '', text: '' }];
  function walk(node: DefaultTreeAdapterMap['node']) {
    if ('tagName' in node) {
      if (['style', 'script'].includes(node.tagName)) return;
      const id = node.attrs.find((a) => a.name === 'id')?.value;
      if (id && /^h[2-6]$/.test(node.tagName)) result.push({ id, text: '' });
    }
    if ('value' in node) result[result.length - 1].text += node.value;
    if ('childNodes' in node) node.childNodes.forEach(walk);
    if ('tagName' in node && /^(p|li|td|th|br|h[1-6]|summary|pre)$/.test(node.tagName)) {
      result[result.length - 1].text += ' ';
    }
  }
  walk(parseFragment(html));
  return result.map(({ id, text }) => ({ id, text: text.replace(/\s+/g, ' ').trim() }));
}

export async function GET({ params }: { params: { lang: SiteLang } }) {
  const data = await getSearchData(params.lang);
  return Response.json(
    data.map(({ entry, href }) => ({
      href,
      sections: sections(entry.rendered?.html ?? ''),
    })),
  );
}
