import React, { useEffect, useMemo, useState } from "react";
import Loader from "../../components/ui/Loader";

const mockOrders = [
  { id: "ORD-1001", userName: "Aman Verma", total: 12.5, status: "Pending", paymentStatus: "Paid" },
  { id: "ORD-1002", userName: "Riya Shah", total: 8.0, status: "Preparing", paymentStatus: "Paid" },
  { id: "ORD-1003", userName: "Dev Kumar", total: 5.25, status: "Completed", paymentStatus: "Paid" },
  { id: "ORD-1004", userName: "Maya Das", total: 7.4, status: "Cancelled", paymentStatus: "Refunded" },
  { id: "ORD-1005", userName: "Neha Jain", total: 14.1, status: "Pending", paymentStatus: "Unpaid" },
  { id: "ORD-1006", userName: "Ishan Roy", total: 9.9, status: "Completed", paymentStatus: "Paid" }
];

const statusClasses = {
  Pending: "bg-amber-100 text-amber-700",
  Preparing: "bg-sky-100 text-sky-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700"
};

const paymentClasses = {
  Paid: "bg-indigo-100 text-indigo-700",
  Unpaid: "bg-yellow-100 text-yellow-700",
  Refunded: "bg-purple-100 text-purple-700"
};

const PAGE_SIZE = 5;

function Orders() {
  const [orders, setOrders] = useState([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadOrders() {
      try {
        setLoading(true);
        setError("");

        // TODO: Replace mock timeout/data with GET /orders
        await new Promise((resolve) => setTimeout(resolve, 400));
        if (!active) return;
        setOrders(mockOrders);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load orders.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadOrders();
    return () => {
      active = false;
    };
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(query.toLowerCase()) ||
        order.userName.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));

  const paginatedOrders = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredOrders.slice(start, start + PAGE_SIZE);
  }, [filteredOrders, page]);

  useEffect(() => {
    setPage(1);
  }, [query, statusFilter]);

  const handleStatusUpdate = (id, nextStatus) => {
    // TODO: Replace local update with PUT /orders/:id/status
    setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, status: nextStatus } : order)));
  };

  return (
    <div className="space-y-6 bg-gray-50">
      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 shadow-md">{error}</div>}

      <div className="rounded-2xl bg-white p-6 shadow-md">
        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by order ID or user name"
            className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
          />
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-gray-200 px-3 py-2 text-sm"
          >
            <option>All</option>
            <option>Pending</option>
            <option>Preparing</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
        </div>
      </div>

      {loading ? (
        <Loader label="Loading orders..." />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white shadow-md">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">User Name</th>
                  <th className="px-4 py-3">Total Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {paginatedOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{order.id}</td>
                    <td className="px-4 py-3 text-gray-700">{order.userName}</td>
                    <td className="px-4 py-3 text-gray-700">${order.total.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusClasses[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-1 text-xs font-medium ${paymentClasses[order.paymentStatus]}`}>
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status}
                        onChange={(event) => handleStatusUpdate(order.id, event.target.value)}
                        className="rounded-lg border border-gray-200 px-2 py-1 text-xs"
                      >
                        <option>Pending</option>
                        <option>Preparing</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3 text-sm">
            <span className="text-gray-500">Page {page} of {totalPages}</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                className="rounded-lg border border-gray-200 px-3 py-1.5 text-gray-700 disabled:opacity-50"
                disabled={page === 1}
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                className="rounded-lg border border-gray-200 px-3 py-1.5 text-gray-700 disabled:opacity-50"
                disabled={page === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
