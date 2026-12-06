import { describe, expect, it } from 'vitest';
import { allRows } from '../fetch-all';

const table = (n: number) => Array.from({ length: n }, (_, i) => i);

describe('allRows', () => {
  it('reads past the page limit until a short page', async () => {
    const asked: Array<[number, number]> = [];
    const rows = table(25);
    const out = await allRows<number>(async (a, b) => {
      asked.push([a, b]);
      return { data: rows.slice(a, b + 1), error: null };
    }, 10);
    expect(out).toEqual(rows);
    expect(asked).toEqual([[0, 9], [10, 19], [20, 29]]);
  });

  it('asks once more when the last page is exactly full', async () => {
    let calls = 0;
    const out = await allRows<number>(async (a, b) => { calls += 1; return { data: table(20).slice(a, b + 1), error: null }; }, 10);
    expect(out).toHaveLength(20);
    expect(calls).toBe(3);
  });

  it('fails rather than returning part of the rows', async () => {
    await expect(allRows(async (a) => (a === 0 ? { data: table(10), error: null } : { data: null, error: new Error('boom') }), 10)).rejects.toThrow('boom');
  });
});
