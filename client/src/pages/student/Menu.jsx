import React, { useEffect, useMemo, useState } from "react";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";

const mockItems = [
  { id: 1, name: "Paneer Bowl", category: "Meals", price: 6.8, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80" },
  { id: 2, name: "Veg Wrap", category: "Snacks", price: 4.5, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80" },
  { id: 3, name: "Fruit Cup", category: "Dessert", price: 3.2, image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=500&q=80" },
  { id: 4, name: "Pasta Box", category: "Meals", price: 5.9, image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500&q=80" }
];

function Menu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let active = true;

    async function loadMenu() {
      try {
        setLoading(true);
        setError("");

        // TODO: Replace mock timeout/data with GET /menu for student view
        await new Promise((resolve) => setTimeout(resolve, 300));
        if (!active) return;
        setItems(mockItems);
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

  const visibleItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [items, query, category]);

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-6">
      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 shadow-md">{error}</div>}

      <div className="rounded-2xl bg-white p-6 shadow-md">
        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <input
            type="text"
            placeholder="Search food items"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
          />
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
          >
            <option>All</option>
            <option>Meals</option>
            <option>Snacks</option>
            <option>Dessert</option>
          </select>
        </div>
      </div>

      {loading ? (
        <Loader label="Loading menu..." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {visibleItems.map((item) => (
            <div key={item.id} className="rounded-2xl bg-white p-4 shadow-md">
              <img src={item.image} alt={item.name} className="h-36 w-full rounded-xl object-cover" />
              <h3 className="mt-3 font-semibold text-gray-900">{item.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{item.category}</p>
              <p className="mt-1 text-sm font-medium text-indigo-700">${item.price.toFixed(2)}</p>
              <Button className="mt-3 w-full" size="sm">Add to Cart</Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
