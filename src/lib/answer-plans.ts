import type { VerifiedPackage } from '../data/verified-package';
import { reviewedBasis } from './reviewed-cost';

type AnswerPart = { text: string; href?: string };

/** Use the catalog routes for this build, including the same source checks as the cost table. */
export function createAnswerLinker(offers: readonly VerifiedPackage[]) {
  const paths = new Map<string, string>();
  for (const offer of offers) {
    const row = reviewedBasis(offer);
    if (row) paths.set(row.code, row.path);
  }

  return (answer: string, path: string): AnswerPart[] => {
    const linked = new Set([path.replace(/\/$/, '')]);
    const parts: AnswerPart[] = [];
    let start = 0;
    // A URL is a single token. Match whole words so SD90 cannot match inside 12SD90.
    for (const match of answer.matchAll(/(?:https?:\/\/|www\.)\S+|[\p{L}\p{M}\p{N}_]+/giu)) {
      const text = match[0];
      const href = paths.get(text.toUpperCase());
      if (!href || linked.has(href)) continue;
      if (match.index > start) parts.push({ text: answer.slice(start, match.index) });
      parts.push({ text, href });
      linked.add(href);
      start = match.index + text.length;
    }
    if (start < answer.length) parts.push({ text: answer.slice(start) });
    return parts;
  };
}
