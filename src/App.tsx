import { useState } from 'react';
import { Phone, MapPin, Clock, Flame } from 'lucide-react';
import Header from '@/components/Header';
import MenuSection from '@/components/MenuSection';
import CartBar from '@/components/CartBar';
import CartDrawer from '@/components/CartDrawer';
import { useCart } from '@/hooks/useCart';
import { categories, PHONES, BRANCHES } from '@/data/menu';
import type { MenuItem } from '@/data/menu';

export default function App() {
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  const handleAdd = (item: MenuItem, size: string | null, price: number) => {
    cart.add(item, size, price);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-neutral-950 text-neutral-100">
      <Header categories={categories} />

      <main className="pt-36 sm:pt-32">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.18),transparent_60%)]" />
          <div className="relative max-w-6xl mx-auto px-4 pt-10 pb-12 text-center">
            <span className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full mb-4">
              <Flame className="w-3.5 h-3.5" /> منيو باب الحارة الشامي
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-l from-amber-300 via-orange-400 to-amber-300 bg-clip-text text-transparent leading-tight">
              باب الحارة الشامي
            </h1>
            <p className="mt-2 text-neutral-400 text-sm sm:text-base">الباب الأقرب لقلبك</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto text-right">
              {BRANCHES.map((b, i) => (
                <div
                  key={b}
                  className="flex items-start gap-2 bg-neutral-900/70 border border-neutral-800 rounded-xl p-3 text-xs sm:text-sm"
                >
                  <MapPin className="w-4 h-4 mt-0.5 text-orange-500 shrink-0" />
                  <span>
                    <span className="block font-bold text-neutral-200">فرع {i === 0 ? 'أول' : 'ثاني'}</span>
                    <span className="text-neutral-400">{b}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs">
              {PHONES.map((p) => (
                <a
                  key={p}
                  href={`tel:${p}`}
                  dir="ltr"
                  className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 hover:border-amber-500/50 px-3 py-1.5 rounded-full text-neutral-300 hover:text-amber-400 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" /> {p}
                </a>
              ))}
              <span className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full text-neutral-400">
                <Clock className="w-3.5 h-3.5" /> دليفري لجميع المناطق
              </span>
            </div>
          </div>
        </section>

        {/* Menu */}
        <div className="max-w-6xl mx-auto px-4 pb-40 space-y-10">
          {categories.map((c) => (
            <MenuSection key={c.id} category={c} onAdd={handleAdd} />
          ))}
        </div>

        {/* Footer */}
        <footer className="border-t border-neutral-800 bg-neutral-950 pb-24">
          <div className="max-w-6xl mx-auto px-4 py-8 text-center text-xs text-neutral-500 space-y-2">
            <p className="text-amber-500 font-bold text-sm">باب الحارة الشامي - الباب الأقرب لقلبك</p>
            <p>بلقاس - شارع أبورجيلة بجوار مدرسة النهضة | بلقاس - ميدان أولاد عمر - برج الجوهري</p>
            <p dir="ltr">{PHONES.join(' - ')}</p>
          </div>
        </footer>
      </main>

      <CartBar
        count={cart.count}
        total={cart.total}
        lines={cart.lines}
        onOpen={() => setCartOpen(true)}
      />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lines={cart.lines}
        total={cart.total}
        count={cart.count}
        changeQty={cart.changeQty}
        removeLine={cart.removeLine}
        clear={cart.clear}
      />
    </div>
  );
}
