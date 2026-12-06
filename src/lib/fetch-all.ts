/** The database hands back at most this many rows per request, silently. */
export const PAGE_SIZE = 1000;

/**
 * Every row of a query, a page at a time. Money totals must never be worked from only the first thousand rows.
 * The query given to `page` needs a stable order (end it with the id), or pages can overlap or skip.
 */
export async function allRows<T>(page: (from: number, to: number) => PromiseLike<{ data: unknown; error: unknown }>, size: number = PAGE_SIZE): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += size) {
    const { data, error } = await page(from, from + size - 1);
    if (error) throw error;
    const rows = (data ?? []) as T[];
    out.push(...rows);
    if (rows.length < size) return out;
  }
}
