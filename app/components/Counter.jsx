import useCounterStore from '../store';

export default function Counter({ itemId }) {
    const updateQuantity = useCounterStore(state => state.updateQuantity);
    const quantity = useCounterStore(state => 
        state.items.find(item => item.id === itemId)?.quantity || 0
    );

    return (
    <div className="flex items-center gap-2">
        <button 
            onClick={() => updateQuantity(itemId, -1)}
            className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold flex items-center justify-center transition-colors cursor-pointer"
        >
            -
        </button>
        <span className="w-8 text-center font-semibold text-amber-900">{quantity}</span>
        <button 
            onClick={() => updateQuantity(itemId, 1)}
            className="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold flex items-center justify-center transition-colors cursor-pointer"
        >
            +
        </button>
    </div>
  )
}
