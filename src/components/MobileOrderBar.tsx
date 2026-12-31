import { ShoppingBag } from 'lucide-react';

interface MobileOrderBarProps {
  totalItems: number;
  totalPrice: number;
}

export function MobileOrderBar({ totalItems, totalPrice }: MobileOrderBarProps) {
  if (totalItems === 0) return null;

  return (
    <div className="md:hidden fixed bottom-3 left-3 right-3 z-40">
      <a
        href="#preorder"
        className="flex items-center justify-between gap-3 px-4 py-3 rounded-full bg-espresso text-cream shadow-lg border border-oat/25"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center">
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} reserved
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-semibold">
            ${totalPrice.toFixed(2)}
          </span>
          <span className="px-3 py-1 rounded-full bg-terracotta text-white text-xs font-semibold">
            Checkout &rarr;
          </span>
        </div>
      </a>
    </div>
  );
}
