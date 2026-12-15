/**
 * /docs/llms.txt: a plain list of every docs page, for AI tools.
 * See https://llmstxt.org. The Ask AI prompt points the AI here, so that it
 * can find the right page for a question.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { base } from '../utils/base-url';

// The sections in the order a new user meets them.
const sections: [folder: string, heading: string][] = [
  ['getting-started', 'Start here'],
  ['reducers', 'Blocking and nudge tools (the Reducers tab)'],
  ['unlock-challenges', 'The warning screen'],
  ['focus', 'Focus mode'],
  ['usage', 'Screen time'],
  ['settings', 'Settings'],
  ['help', 'Help'],
];

export const GET: APIRoute = async ({ site }) => {
  const docsUrl = new URL(base, site).href;
  const pages = await getCollection('docs');

  const lines = [
    '# Curbox docs',
    '',
    '> Curbox is a free, open source Android app that blocks distracting apps, websites, reels and shorts. It works on the phone only, with no internet permission.',
    '',
    'The app has 4 tabs: Usage, Focus, Reducers and Info. A block is called a group. A group has apps and websites, active hours (when it is on), a usage limit (time allowed) and a warning screen (what you must do to get in).',
    '',
  ];

  for (const [folder, heading] of sections) {
    const inSection = pages
      .filter((p) => p.id.startsWith(`${folder}/`))
      .sort((a, b) => (a.data.sidebar?.order ?? 99) - (b.data.sidebar?.order ?? 99));
    if (inSection.length === 0) continue;

    lines.push(`## ${heading}`, '');
    for (const p of inSection) {
      const slug = p.id.replace(/\.mdx?$/, '');
      const desc = p.data.description ? `: ${p.data.description}` : '';
      lines.push(`- [${p.data.title}](${docsUrl}${slug}/)${desc}`);
    }
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
