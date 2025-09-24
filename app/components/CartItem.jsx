import Image from "next/image";
import Counter from "./Counter";
import useCounterStore from "../store";

export default function CartItem({item}) {
  const quantity = useCounterStore(
    state => state.items.find(i => i.id === item.id)?.quantity || 0
  );

  const subtotal = item.price * quantity;

  return (
    <div className="flex items-center justify-between p-4 border-b border-amber-200 bg-white hover:bg-amber-50 transition-colors">
        <Image src={item.image} alt={item.title} width={64} height={64} className="object-contain bg-white p-2 rounded-lg" />
        <div className="flex-1 mx-4">
            <h2 className="text-lg font-semibold text-amber-900 truncate max-w-md">{item.title}</h2>
            <p className="text-amber-600 font-medium">${item.price}</p>
        </div>
        <Counter itemId={item.id} />
        <div className="ml-4">
            <p className="font-semibold text-amber-900">Subtotal: ${subtotal.toFixed(2)}</p>
        </div>
    </div>
  )
}
