// Only confirmed duplicate posts. Distinct how-to articles keep their own URLs.
export const guideRedirects = Object.freeze({
  'b4-review-01-b': 'b4-review-01-a',
  'b4-review-02-b': 'b4-review-02-a',
  'b4-review-03-b': 'b4-review-03-a',
  'b4-review-05-b': 'b4-review-05-a',
  'b4-review-10-b': 'b4-review-10-a',
  'b4-review-11-b': 'b4-review-11-a',
  'b4-review-12-b': 'b4-review-12-a',
  'b4-review-13-b': 'b4-review-13-a',
  'b4-review-14-b': 'b4-review-14-a',
  'b4-review-15-b': 'b4-review-15-a',
});

/** @param {{slug: string}} post */
export function isPrimaryGuide(post) {
  return !Object.hasOwn(guideRedirects, post.slug);
}
