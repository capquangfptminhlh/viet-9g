import { articleInfo } from '../lib/article-info';
import { getCollection } from 'astro:content';
import { isPrimaryGuide } from '../data/guide-redirects.mjs';
import type { APIRoute } from 'astro';

export const prerender = true;

const SITE = 'https://www.tracuugoicuoc.com';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts')).filter(isPrimaryGuide);
  const items = posts
    .slice()
    .sort((a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0))
    .map((post) => {
      const url = new URL(`/posts/${post.slug}`, SITE).href;
      const {title, summary:description} = articleInfo(post);
      const pubDate = post.data.date ? `<pubDate>${post.data.date.toUTCString()}</pubDate>` : '';

      return [
        '<item>',
        `<title>${escapeXml(title)}</title>`,
        `<link>${escapeXml(url)}</link>`,
        `<guid isPermaLink="true">${escapeXml(url)}</guid>`,
        pubDate,
        `<description>${escapeXml(description)}</description>`,
        '</item>',
      ].filter(Boolean).join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Tra Cứu Gói Cước Viettel</title>
<link>${SITE}</link>
<description>Hướng dẫn tra cứu data, quản lý gói cước và sử dụng dịch vụ Viettel.</description>
<language>vi-VN</language>
<atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  });
};
