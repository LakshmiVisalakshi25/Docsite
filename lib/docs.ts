import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';

const docsDir = path.join(process.cwd(), '_docs');

export interface DocMeta {
  slug: string;
  title: string;
  description: string;
  order: number;
}

export function getDocSlugs(locale: string, version: string): string[] {
  const dir = path.join(docsDir, locale, version);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(f => f.replace('.md', ''));
}

export function getAllDocMeta(locale: string, version: string): DocMeta[] {
  const slugs = getDocSlugs(locale, version);
  return slugs
    .map(slug => {
      const raw = fs.readFileSync(path.join(docsDir, locale, version, `${slug}.md`), 'utf8');
      const { data } = matter(raw);
      return { slug, title: data.title || slug, description: data.description || '', order: data.order || 99 };
    })
    .sort((a, b) => a.order - b.order);
}

export async function getDocContent(locale: string, version: string, slug: string) {
  let filePath = path.join(docsDir, locale, version, `${slug}.md`);
  if (!fs.existsSync(filePath)) filePath = path.join(docsDir, 'en', version, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const processed = await remark().use(remarkGfm).use(remarkHtml, { sanitize: false }).process(content);

  return {
    slug,
    title: data.title || slug,
    description: data.description || '',
    order: data.order || 99,
    content: processed.toString(),
  };
}

export function addHeadingIds(html: string): string {
  return html.replace(/<h([2-4])>(.*?)<\/h\1>/gi, (_, level, text) => {
    const id = text.replace(/<[^>]+>/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `<h${level} id="${id}">${text}</h${level}>`;
  });
}

export function extractHeadings(html: string) {
  const results: { id: string; text: string; level: number }[] = [];
  const re = /<h([2-4])[^>]*id="([^"]*)"[^>]*>(.*?)<\/h[2-4]>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    results.push({ level: parseInt(m[1]), id: m[2], text: m[3].replace(/<[^>]+>/g, '') });
  }
  return results;
}

export function getAllDocsForSearch() {
  const locales = ['en', 'es', 'fr', 'de'];
  const versions = ['v1', 'v2', 'v3'];
  const results: { id: string; title: string; content: string; url: string; locale: string }[] = [];

  for (const locale of locales) {
    for (const version of versions) {
      for (const slug of getDocSlugs(locale, version)) {
        const raw = fs.readFileSync(path.join(docsDir, locale, version, `${slug}.md`), 'utf8');
        const { data, content } = matter(raw);
        results.push({
          id: `${locale}-${version}-${slug}`,
          title: data.title || slug,
          content: content.replace(/[#*`\[\]]/g, ' ').slice(0, 500),
          url: `/docs/${version}/${slug}`,
          locale,
        });
      }
    }
  }
  return results;
}
