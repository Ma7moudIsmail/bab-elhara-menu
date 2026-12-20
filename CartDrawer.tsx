import { useState } from 'react';
import { X, Minus, Plus, Trash2, Send, ShoppingBag, User, MapPin, Phone } from 'lucide-react';
import type { CartLine } from '@/hooks/useCart';
import { WHATSAPP_NUMBER, PHONES } from '@/data/menu';

type Props = {
  open: boolean;
  onClose: () => void;
  lines: CartLine[];
  total: number;
  count: number;
  changeQty: (key: string, delta: number) => void;
  removeLine: (key: string) => void;
  clear: () => void;
};

const fmt = (n: number) => `${n.toLocaleString('ar-EG')} ج.م`;

export default function CartDrawer({
  open,
  onClose,
  lines,
  total,
  count,
  changeQty,
  removeLine,
  clear,
}: Props) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const buildMessage = () => {
    const itemLines = lines.map(
      (l) => `• ${l.name}${l.size ? ` (${l.size})` : ''} × ${l.qty} = ${fmt(l.price * l.qty)}`
    );
    return [
      '🍽️ طلب جديد من باب الحارة الشامي',
      '────────────────',
      ...itemLines,
      '────────────────',
      `إجمالي عدد الأصناف: ${count}`,
      `💰 الإجمالي: ${fmt(total)}`,
      name.trim() ? `👤 اسم العميل: ${name.trim()}` : '',
      address.trim() ? `📍 العنوان: ${address.trim()}` : '',
      notes.trim() ? `📝 ملاحظات: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const orderNow = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      <aside
        dir="rtl"
        className={`fixed top-0 bottom-0 left-0 z-50 w-full max-w-md bg-neutral-950 border-r border-amber-500/20 flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-neutral-800">
          <h2 className="flex items-center gap-2 font-extrabold text-lg text-amber-400">
            <ShoppingBag className="w-5 h-5" /> سلة الطلبات
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {lines.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-neutral-500 gap-3 text-center">
              <ShoppingBag className="w-12 h-12 opacity-40" />
              <p>سلتك فارغة</p>
              <p className="text-xs">أضف أصنافك المفضلة من المنيو</p>
            </div>
          ) : (
            lines.map((l) => (
              <div
                key={l.key}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-3 flex items-center gap-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-neutral-100 truncate">{l.name}</p>
                  {l.size && <p className="text-xs text-amber-400/90">الحجم: {l.size}</p>}
                  <p className="text-sm font-extrabold text-amber-400 mt-0.5">{fmt(l.price * l.qty)}</p>
                </div>
                <div className="flex items-center gap-1 bg-neutral-800 rounded-lg p-1">
                  <button
                    onClick={() => changeQty(l.key, 1)}
                    className="p-1.5 rounded-md text-amber-400 hover:bg-neutral-700 transition-colors"
                    aria-label="زيادة"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <span className="w-6 text-center font-bold text-sm">{l.qty}</span>
                  <button
                    onClick={() => changeQty(l.key, -1)}
                    className="p-1.5 rounded-md text-neutral-300 hover:bg-neutral-700 transition-colors"
                    aria-label="تقليل"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={() => removeLine(l.key)}
                  className="p-1.5 rounded-md text-neutral-500 hover:text-red-400 hover:bg-neutral-800 transition-colors"
                  aria-label="حذف"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-neutral-800 p-4 space-y-3">
            <div className="grid grid-cols-1 gap-2">
              <label className="relative">
                <User className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="اسم العميل"
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl py-2.5 pr-10 pl-3 text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </label>
              <label className="relative">
                <MapPin className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="العنوان (للدليفري)"
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl py-2.5 pr-10 pl-3 text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="ملاحظات إضافية (اختياري)"
                rows={2}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl py-2.5 px-3 text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
              />
            </div>

            <div className="flex items-center justify-between font-extrabold">
              <span className="text-neutral-300">الإجمالي</span>
              <span className="text-amber-400 text-xl">{fmt(total)}</span>
            </div>

            <button
              onClick={orderNow}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-extrabold bg-gradient-to-l from-emerald-600 to-emerald-500 text-white hover:brightness-110 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-emerald-950/40"
            >
              <Send className="w-5 h-5" /> اطلب الآن عبر واتساب
            </button>

            <div className="flex items-center justify-between">
              <button
                onClick={clear}
                className="text-xs text-neutral-500 hover:text-red-400 transition-colors"
              >
                إفراغ السلة
              </button>
              <a
                href={`tel:${PHONES[0]}`}
                dir="ltr"
                className="flex items-center gap-1 text-xs text-neutral-400 hover:text-amber-400 transition-colors"
              >
                <Phone className="w-3 h-3" /> {PHONES[0]}
              </a>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
