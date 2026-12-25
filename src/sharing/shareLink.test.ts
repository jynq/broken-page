import { describe, expect, it } from 'vitest';
import { buildShareLink, readShareLink } from './shareLink';

const page = 'https://example.com/shop/';

describe('share link', () => {
  it('restores exactly the faults it was built from', () => {
    const link = buildShareLink(page, ['pale-text', 'heavy-images'], 'pl');
    expect(link).toBe(`${page}?faults=heavy-images,pale-text&lang=pl`);
    expect(readShareLink(link)).toEqual({ faults: ['heavy-images', 'pale-text'], language: 'pl' });
  });

  it('ignores unknown faults and languages', () => {
    expect(readShareLink(`${page}?faults=pale-text,unknown&lang=xx`)).toEqual({ faults: ['pale-text'], language: null });
  });

  it('keeps unrelated parameters and replaces its own', () => {
    expect(buildShareLink(`${page}?source=card&faults=pale-text&lang=pl`, [], 'en')).toBe(`${page}?source=card&lang=en`);
  });
});
