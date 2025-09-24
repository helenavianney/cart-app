'use client';

import useCounterStore from "../store";

export default function Basket() {
  const totalItems = useCounterStore(state => 
    state.items.reduce((sum, item) => sum + (item.quantity || 0), 0)
  );

  return (
    <div className="flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full shadow-sm hover:bg-amber-200 transition-colors">
      <span className="text-xl">🛒</span>
      <span className="font-semibold text-amber-900">{totalItems}</span>
    </div>
  )
}
