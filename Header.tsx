import { useEffect, useState } from 'react';
import { Phone, MapPin, UtensilsCrossed } from 'lucide-react';
import { PHONES, BRANCHES } from '@/data/menu';
import type { MenuCategory } from '@/data/menu';

type Props = { categories: MenuCategory[] };

export default function Header({ categories }: Props) {
  const [active, setActive] = useState(categories[0]?.id ?? '');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    categories.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [categories]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-950/95 shadow-lg shadow-black/40 border-b border-amber-500/20'
          : 'bg-gradient-to-b from-neutral-950/90 to-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between gap-3 py-3">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-right shrink-0"
          >
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md shadow-orange-900/40">
              <UtensilsCrossed className="w-5 h-5 text-neutral-950" />
            </span>
            <span className="leading-tight">
              <span className="block font-bold text-amber-400 text-lg">باب الحارة الشامي</span>
              <span className="block text-[11px] text-neutral-300">الباب الأقرب لقلبك</span>
            </span>
          </button>
          <div className="hidden sm:flex flex-col items-end text-[11px] text-neutral-300 gap-0.5">
            {PHONES.map((p) => (
              <a key={p} href={`tel:${p}`} dir="ltr" className="flex items-center gap-1 hover:text-amber-400 transition-colors">
                <Phone className="w-3 h-3" /> {p}
              </a>
            ))}
            <span className="flex items-center gap-1 text-neutral-400">
              <MapPin className="w-3 h-3" /> فرعان في بلقاس
            </span>
          </div>
        </div>
        <nav className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide" dir="rtl">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => go(c.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm whitespace-nowrap border transition-all duration-200 ${
                active === c.id
                  ? 'bg-amber-500 text-neutral-950 font-bold border-amber-400 shadow-md shadow-amber-900/40'
                  : 'bg-neutral-900/80 text-neutral-200 border-neutral-700/60 hover:border-amber-500/60 hover:text-amber-300'
              }`}
            >
              {c.title.replace(/^باب /, '')}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
