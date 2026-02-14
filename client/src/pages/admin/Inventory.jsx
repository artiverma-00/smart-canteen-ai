import React, { useEffect, useState } from "react";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import Modal from "../../components/ui/Modal";

const mockInventory = [
  { id: 1, itemName: "Tomatoes", quantity: 12, unit: "kg", expiryDate: "2026-02-18" },
  { id: 2, itemName: "Bread", quantity: 6, unit: "packs", expiryDate: "2026-02-15" },
  { id: 3, itemName: "Cheese", quantity: 30, unit: "slices", expiryDate: "2026-02-25" }
];

function isLowStock(quantity) {
  return Number(quantity) < 10;
}

function daysUntil(date) {
  return Math.ceil((new Date(date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

function Inventory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const [nextQuantity, setNextQuantity] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadInventory() {
      try {
        setLoading(true);
        setError("");

        // TODO: Replace mock timeout/data with GET /inventory
        await new Promise((resolve) => setTimeout(resolve, 400));
        if (!active) return;
        setItems(mockInventory);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load inventory.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadInventory();
    return () => {
      active = false;
    };
  }, []);

  const openUpdateModal = (item) => {
    setSelected(item);
    setNextQuantity(item.quantity);
    setOpen(true);
  };

  const handleUpdateStock = (event) => {
    event.preventDefault();

    // TODO: Replace local update with PUT /inventory/:id
    setItems((prev) => prev.map((item) => (item.id === selected.id ? { ...item, quantity: Number(nextQuantity) } : item)));
    setOpen(false);
  };

  return (
    <div className="space-y-6 bg-gray-50">
      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 shadow-md">{error}</div>}

      {loading ? (
        <Loader label="Loading inventory..." />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white shadow-md">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-3">Item Name</th>
                  <th className="px-4 py-3">Quantity</th>
                  <th className="px-4 py-3">Unit</th>
                  <th className="px-4 py-3">Expiry Date</th>
                  <th className="px-4 py-3">Stock Alert</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((item) => {
                  const nearExpiry = daysUntil(item.expiryDate) <= 2;
                  return (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-800">{item.itemName}</td>
                      <td className="px-4 py-3 text-gray-700">{item.quantity}</td>
                      <td className="px-4 py-3 text-gray-700">{item.unit}</td>
                      <td className={`px-4 py-3 ${nearExpiry ? "font-medium text-red-600" : "text-gray-700"}`}>{item.expiryDate}</td>
                      <td className="px-4 py-3">
                        {isLowStock(item.quantity) ? (
                          <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-700">Low Stock</span>
                        ) : (
                          <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700">Healthy</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Button size="sm" variant="secondary" onClick={() => openUpdateModal(item)}>Update Stock</Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Update Stock">
        <form onSubmit={handleUpdateStock} className="space-y-3">
          <p className="text-sm text-gray-700">Item: {selected?.itemName}</p>
          <input
            type="number"
            min="0"
            value={nextQuantity}
            onChange={(event) => setNextQuantity(event.target.value)}
            className="w-full rounded-xl border border-gray-200 px-3 py-2"
          />
          <p className="text-xs text-gray-500">{/* TODO: Persist updated quantity via inventory API */}Mock update only.</p>
          <Button type="submit" className="w-full">Save Quantity</Button>
        </form>
      </Modal>
    </div>
  );
}

export default Inventory;
