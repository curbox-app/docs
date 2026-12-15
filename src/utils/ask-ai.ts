/**
 * The prompt and the AI sites for "Ask AI".
 *
 * Used by the links below each page title (AskAI.astro) and by the
 * Ask AI dialog in the header (AskAIDialog.astro). Change the prompt here.
 */

export interface AiTarget {
  name: string;
  /** Opens the AI site with the prompt filled in. */
  url: (prompt: string) => string;
}

export const aiTargets: AiTarget[] = [
  // `?q=` sends the prompt at once. `hints=search` lets ChatGPT open the docs.
  { name: 'ChatGPT', url: (p) => `https://chatgpt.com/?hints=search&q=${encodeURIComponent(p)}` },
  // `?q=` puts the prompt in the message box.
  { name: 'Claude', url: (p) => `https://claude.ai/new?q=${encodeURIComponent(p)}` },
];

interface PromptOptions {
  /** The full address of the docs home, for example https://curbox.app/docs/ */
  docsUrl: string;
  /** The full address of the page that the reader is on. */
  pageUrl: string;
  /** The reader's question. Without it, the AI asks the reader what they want. */
  question?: string;
}

export function buildPrompt({ docsUrl, pageUrl, question }: PromptOptions): string {
  const noSlash = (u: string) => u.replace(/\/$/, '');
  const onHome = noSlash(pageUrl) === noSlash(docsUrl);
  const lines = [
    'I use Curbox, a free Android app that blocks distracting apps.',
    `The Curbox docs are at ${docsUrl}`,
    `A list of all the docs pages is at ${docsUrl}llms.txt`,
    ...(onHome ? [] : [`I am on this page: ${pageUrl}`]),
    '',
    'Read the docs pages that you need. Then help me with numbered steps.',
    'Use the exact names of the screens and buttons in the app, for example Reducers > Apps and Websites.',
    'If the docs do not answer my question, say so. Do not guess.',
    '',
  ];

  const q = question?.trim();
  lines.push(q ? `My question: ${q}` : 'First, ask me what I want to do.');
  return lines.join('\n');
}
