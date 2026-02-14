import React, { useEffect, useMemo, useState } from "react";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import Modal from "../../components/ui/Modal";

const mockMenu = [
  { id: 1, name: "Paneer Bowl", price: 6.8, category: "Meals", description: "Protein-rich bowl", available: true, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80" },
  { id: 2, name: "Veg Wrap", price: 4.5, category: "Snacks", description: "Fresh veggie wrap", available: true, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80" },
  { id: 3, name: "Fruit Cup", price: 3.2, category: "Dessert", description: "Seasonal fruits", available: false, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500&q=80" }
];

const emptyForm = {
  name: "",
  price: "",
  category: "Meals",
  description: "",
  available: true,
  image: ""
};

function MenuManagement() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMenu() {
      try {
        setLoading(true);
        setError("");

        // TODO: Replace mock timeout/data with GET /menu
        await new Promise((resolve) => setTimeout(resolve, 400));
        if (!active) return;
        setItems(mockMenu);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load menu.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMenu();
    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => categoryFilter === "All" || item.category === categoryFilter);
  }, [items, categoryFilter]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setPreview("");
    setFormError("");
    setOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      price: String(item.price),
      category: item.category,
      description: item.description,
      available: item.available,
      image: item.image || ""
    });
    setPreview(item.image || "");
    setFormError("");
    setOpen(true);
  };

  const validateForm = () => {
    if (!form.name.trim()) return "Name is required.";
    if (!form.price || Number(form.price) <= 0) return "Price must be greater than 0.";
    if (!form.description.trim()) return "Description is required.";
    return "";
  };

  const handleSave = (event) => {
    event.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    const payload = {
      id: editingId ?? Date.now(),
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category,
      description: form.description.trim(),
      available: form.available,
      image: preview || form.image
    };

    // TODO: Replace local mutation with POST /menu and PUT /menu/:id
    if (editingId) {
      setItems((prev) => prev.map((item) => (item.id === editingId ? payload : item)));
    } else {
      setItems((prev) => [payload, ...prev]);
    }

    setOpen(false);
  };

  const handleDelete = (id) => {
    // TODO: Replace local mutation with DELETE /menu/:id
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6 bg-gray-50">
      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 shadow-md">{error}</div>}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-6 shadow-md">
        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
        >
          <option>All</option>
          <option>Meals</option>
          <option>Snacks</option>
          <option>Dessert</option>
        </select>
        <Button onClick={openAddModal}>Add Item</Button>
      </div>

      {loading ? (
        <Loader label="Loading menu items..." />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white shadow-md">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-3">Item</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Availability</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="h-10 w-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-medium text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-500">{item.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{item.category}</td>
                    <td className="px-4 py-3 text-gray-700">${item.price.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-1 text-xs font-medium ${item.available ? "bg-emerald-100 text-emerald-700" : "bg-gray-200 text-gray-700"}`}>
                        {item.available ? "Available" : "Unavailable"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button type="button" onClick={() => openEditModal(item)} className="rounded-lg bg-indigo-100 px-2 py-1 text-xs text-indigo-700">Edit</button>
                        <button type="button" onClick={() => handleDelete(item.id)} className="rounded-lg bg-red-100 px-2 py-1 text-xs text-red-700">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title={editingId ? "Edit Item" : "Add Item"}>
        <form onSubmit={handleSave} className="space-y-3">
          <input type="text" placeholder="Name" value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" />
          <input type="number" min="0" step="0.01" placeholder="Price" value={form.price} onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" />
          <select value={form.category} onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm">
            <option>Meals</option>
            <option>Snacks</option>
            <option>Dessert</option>
          </select>
          <textarea placeholder="Description" value={form.description} onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" rows={3} />
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" checked={form.available} onChange={(event) => setForm((prev) => ({ ...prev, available: event.target.checked }))} />
            Available
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setPreview(URL.createObjectURL(file));
            }}
            className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm"
          />
          {preview && <img src={preview} alt="preview" className="h-28 w-full rounded-xl object-cover" />}
          {formError && <p className="text-sm text-red-600">{formError}</p>}
          <p className="text-xs text-gray-500">{/* TODO: Send form data and image upload to menu API */}Using mock save only.</p>
          <Button type="submit" className="w-full">{editingId ? "Update Item" : "Create Item"}</Button>
        </form>
      </Modal>
    </div>
  );
}

export default MenuManagement;
