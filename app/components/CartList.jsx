'use client';
import { useEffect } from "react";
import CartItem from "./CartItem";
import useCounterStore from "../store";

export default function CartList() {
    const items = useCounterStore(state => state.items);
    const fetchItems = useCounterStore(state => state.fetchItems);

    useEffect(() => {
        fetchItems();
    }, [fetchItems])

  return (
    <div className="max-w-4xl mx-auto mt-8 bg-amber-50 rounded-2xl shadow-md overflow-hidden">
        {items.map(item => (
            <CartItem key={item.id} item={item} />
        ))}
    </div>
  )
}