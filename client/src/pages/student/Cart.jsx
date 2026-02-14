import React, { useEffect, useMemo, useState } from "react";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";

const mockCart = [
  { id: 1, name: "Paneer Bowl", price: 6.8, quantity: 1 },
  { id: 2, name: "Veg Wrap", price: 4.5, quantity: 2 }
];

function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCart() {
      try {
        setLoading(true);
        setError("");

        // TODO: Replace mock timeout/data with GET /cart
        await new Promise((resolve) => setTimeout(resolve, 300));
        if (!active) return;
        setItems(mockCart);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load cart.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCart();
    return () => {
      active = false;
    };
  }, []);

  const total = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  const increment = (id) => setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
  const decrement = (id) => setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item)));
  const remove = (id) => setItems((prev) => prev.filter((item) => item.id !== id));

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-6">
      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 shadow-md">{error}</div>}

      {loading ? (
        <Loader label="Loading cart..." />
      ) : (
        <>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white p-4 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => decrement(item.id)} className="rounded-lg border border-gray-200 px-2 py-1">-</button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button type="button" onClick={() => increment(item.id)} className="rounded-lg border border-gray-200 px-2 py-1">+</button>
                    <button type="button" onClick={() => remove(item.id)} className="rounded-lg bg-red-100 px-2 py-1 text-xs text-red-700">Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Total</span>
              <span className="text-xl font-semibold text-gray-900">${total.toFixed(2)}</span>
            </div>
            <p className="mt-2 text-xs text-gray-500">{/* TODO: Replace with checkout API integration */}Checkout is UI-only.</p>
            <Button className="mt-4 w-full">Checkout</Button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
