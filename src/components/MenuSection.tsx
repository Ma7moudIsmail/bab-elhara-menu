import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import type { MenuItem, MenuCategory } from '@/data/menu';

type Props = {
  category: MenuCategory;
  onAdd: (item: MenuItem, size: string | null, price: number) => void;
};

function formatEGP(n: number) {
  return `${n.toLocaleString('ar-EG')} ج.م`;
}

function MenuCard({ item, category, onAdd }: { item: MenuItem } & Omit<Props, 'category'> & { category: MenuCategory }) {
  const sizes = category.sizes ?? null;
  const multi = sizes !== null && Object.keys(item.prices).length > 1;
  const [size, setSize] = useState<string>(() => {
    if (multi && sizes) return sizes.find((s) => item.prices[s] !== undefined) ?? sizes[0];
    return '';
  });
  const [added, setAdded] = useState(false);

  const price = multi ? item.prices[size] : item.prices[''] ?? Object.values(item.prices)[0];
  const disabled = item.onRequest === true;

  const handleAdd = () => {
    if (disabled || price === undefined) return;
    onAdd(item, multi ? size : null, price);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  };

  return (
    <div
      className={`group bg-neutral-900/70 border border-neutral-800 rounded-2xl p-4 flex flex-col gap-3 transition-all duration-200 hover:border-amber-500/50 hover:bg-neutral-900 hover:shadow-lg hover:shadow-orange-950/30 ${
        disabled ? 'opacity-80' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold text-neutral-100 leading-snug">{item.name}</h3>
        <span className="shrink-0 font-extrabold text-amber-400 text-lg leading-none pt-0.5">
          {disabled ? 'حسب الطلب' : formatEGP(price ?? 0)}
        </span>
      </div>
      {item.desc && <p className="text-xs text-neutral-400 leading-relaxed">{item.desc}</p>}
      {multi && sizes && (
        <div className="flex flex-wrap gap-1.5" dir="rtl">
          {sizes
            .filter((s) => item.prices[s] !== undefined)
            .map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all duration-150 ${
                  size === s
                    ? 'bg-amber-500 text-neutral-950 border-amber-400'
                    : 'bg-neutral-800/70 text-neutral-300 border-neutral-700 hover:border-amber-500/50'
                }`}
              >
                {s}
              </button>
            ))}
        </div>
      )}
      <button
        onClick={handleAdd}
        disabled={disabled}
        className={`mt-auto flex items-center justify-center gap-2 w-full py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
          disabled
            ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
            : added
              ? 'bg-emerald-500 text-white'
              : 'bg-gradient-to-l from-orange-600 to-amber-500 text-neutral-950 hover:brightness-110 active:scale-[0.98]'
        }`}
      >
        {added ? (
          <>
            <Check className="w-4 h-4" /> تمت الإضافة
          </>
        ) : (
          <>
            <Plus className="w-4 h-4" /> أضف للسلة
          </>
        )}
      </button>
    </div>
  );
}

export default function MenuSection({ category, onAdd }: Props) {
  return (
    <section id={category.id} className="scroll-mt-40">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-1.5 h-7 rounded-full bg-gradient-to-b from-amber-400 to-orange-600" />
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-amber-400">{category.title}</h2>
          {category.note && <p className="text-xs text-neutral-400 mt-0.5">{category.note}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {category.items.map((item) => (
          <MenuCard key={item.id} item={item} category={category} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}
