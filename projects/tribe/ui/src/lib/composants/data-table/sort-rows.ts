import { SortValue } from './data-table-column';

export type SortDirection = 'ascending' | 'descending';

// Ordre alphabétique français : « Échecs » est classé avec les E.
const COLLATOR = new Intl.Collator('fr', { numeric: true });

export function sortRows<T>(
  rows: readonly T[],
  sortBy: (row: T) => SortValue,
  direction: SortDirection,
): readonly T[] {
  const sign = direction === 'ascending' ? 1 : -1;

  return [...rows].sort((rowA, rowB) => {
    const a = sortBy(rowA);
    const b = sortBy(rowB);
    if (a === null || b === null) {
      return Number(a === null) - Number(b === null);
    }
    return sign * compare(a, b);
  });
}

function compare(a: string | number, b: string | number): number {
  return typeof a === 'number' && typeof b === 'number'
    ? a - b
    : COLLATOR.compare(String(a), String(b));
}
