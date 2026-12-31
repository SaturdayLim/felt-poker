import { describe, expect, it } from 'vitest';
import { CREDITS } from './credits';
import { TOPICS } from './lessons';

const ids = new Set(TOPICS.flatMap((t) => t.lessons.map((l) => l.id)));

describe('credits', () => {
  it('belongs to a lesson that exists, and has at least one source', () => {
    for (const [id, list] of Object.entries(CREDITS)) { expect(ids, id).toContain(id); expect(list.length, id).toBeGreaterThan(0); }
  });
  it('has a company, a title, a secure link, the idea it supports and the date it was checked', () => {
    for (const [id, list] of Object.entries(CREDITS)) {
      expect(new Set(list.map((c) => c.url)).size, id).toBe(list.length);
      for (const c of list) {
        expect(c.url, id).toMatch(/^https:\/\//);
        for (const s of [c.company, c.title, c.idea]) expect(s.trim().length, id).toBeGreaterThan(2);
        expect(c.checked, id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        if (c.name !== undefined) expect(c.name.trim().length, id).toBeGreaterThan(1);
      }
    }
  });
});
