import { ShoppingBag, ChevronUp } from 'lucide-react';
import type { CartLine } from '@/hooks/useCart';

type Props = {
  lines: CartLine[];
  count: number;
  total: number;
  onOpen: () => void;
};

const fmt = (n: number) => `${n.toLocaleString('ar-EG')} ج.م`;

export default function CartBar({ count, total, onOpen }: Props) {
  const visible = count > 0;
  return (
    <div
      dir="rtl"
      className={`fixed bottom-0 inset-x-0 z-40 transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="bg-neutral-950/95 backdrop-blur border-t border-amber-500/30 shadow-[0_-8px_30px_rgba(0,0,0,0.5)]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={onOpen}
            className="flex-1 flex items-center justify-between gap-3 bg-gradient-to-l from-orange-600 to-amber-500 rounded-xl px-4 py-3 text-neutral-950 font-extrabold hover:brightness-110 active:scale-[0.99] transition-all duration-200"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              <span>
                {count} صنف
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              {fmt(total)}
              <ChevronUp className="w-5 h-5" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
