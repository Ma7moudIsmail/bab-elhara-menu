import { useCallback, useMemo, useState } from 'react';
import type { MenuItem } from '@/data/menu';

export type CartLine = {
  key: string;
  itemId: string;
  name: string;
  size: string | null;
  price: number;
  qty: number;
};

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([]);

  const add = useCallback((item: MenuItem, size: string | null, price: number) => {
    const key = `${item.id}::${size ?? ''}`;
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { key, itemId: item.id, name: item.name, size, price, qty: 1 }];
    });
  }, []);

  const changeQty = useCallback((key: string, delta: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const { count, total } = useMemo(() => {
    return lines.reduce(
      (acc, l) => ({
        count: acc.count + l.qty,
        total: acc.total + l.qty * l.price,
      }),
      { count: 0, total: 0 }
    );
  }, [lines]);

  return { lines, add, changeQty, removeLine, clear, count, total };
}
