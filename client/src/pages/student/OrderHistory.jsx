import React, { useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import Modal from "../../components/ui/Modal";

const mockHistory = [
  { id: "ORD-8821", date: "2026-02-10", total: 9.5, status: "Completed", items: ["Veg Wrap", "Juice"] },
  { id: "ORD-8818", date: "2026-02-08", total: 6.8, status: "Preparing", items: ["Paneer Bowl"] },
  { id: "ORD-8811", date: "2026-02-05", total: 4.2, status: "Cancelled", items: ["Fruit Cup"] }
];

const statusClasses = {
  Completed: "bg-emerald-100 text-emerald-700",
  Preparing: "bg-sky-100 text-sky-700",
  Cancelled: "bg-red-100 text-red-700"
};

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadHistory() {
      try {
        setLoading(true);
        setError("");

        // TODO: Replace mock timeout/data with GET /orders/history
        await new Promise((resolve) => setTimeout(resolve, 300));
        if (!active) return;
        setOrders(mockHistory);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load order history.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadHistory();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-6">
      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 shadow-md">{error}</div>}

      {loading ? (
        <Loader label="Loading order history..." />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="rounded-2xl bg-white p-4 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium text-gray-900">{order.id}</p>
                  <p className="text-sm text-gray-500">{order.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-700">${order.total.toFixed(2)}</span>
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusClasses[order.status] || "bg-gray-100 text-gray-700"}`}>{order.status}</span>
                  <Button size="sm" variant="secondary" onClick={() => setSelected(order)}>Details</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title="Order Details">
        {selected && (
          <div className="space-y-2 text-sm text-gray-700">
            <p><span className="font-medium">Order ID:</span> {selected.id}</p>
            <p><span className="font-medium">Date:</span> {selected.date}</p>
            <p><span className="font-medium">Status:</span> {selected.status}</p>
            <p><span className="font-medium">Items:</span> {selected.items.join(", ")}</p>
            <p><span className="font-medium">Total:</span> ${selected.total.toFixed(2)}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default OrderHistory;
