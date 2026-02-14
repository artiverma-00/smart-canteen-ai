import React, { useEffect, useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Card from "../../components/ui/Card";
import Loader from "../../components/ui/Loader";
import { getDailySales, getTopItems } from "../../services/analyticsService";

function normalizeDailySales(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }
  return payload?.chartData || payload?.sales || [];
}

function normalizeTopItems(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }
  return payload?.items || [];
}

function Dashboard() {
  const [dailySales, setDailySales] = useState([]);
  const [topItems, setTopItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [dailySalesResponse, topItemsResponse] = await Promise.all([
          getDailySales(),
          getTopItems()
        ]);

        if (!mounted) return;

        setDailySales(normalizeDailySales(dailySalesResponse));
        setTopItems(normalizeTopItems(topItemsResponse));
      } catch (err) {
        if (!mounted) return;
        setError(err.message || "Failed to load dashboard analytics.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadData();
    return () => {
      mounted = false;
    };
  }, []);

  const totals = useMemo(() => {
    const totalRevenue = dailySales.reduce((sum, item) => sum + Number(item.revenue || 0), 0);
    const totalOrders = dailySales.reduce((sum, item) => sum + Number(item.orders || 0), 0);

    return {
      totalRevenue,
      totalOrders
    };
  }, [dailySales]);

  if (loading) {
    return <Loader label="Loading dashboard analytics..." />;
  }

  return (
    <div className="space-y-6">
      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 shadow-md">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm text-gray-500">Total Revenue</p>
          <p className="mt-2 text-2xl font-semibold text-gray-900">${totals.totalRevenue.toFixed(2)}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Total Orders</p>
          <p className="mt-2 text-2xl font-semibold text-gray-900">{totals.totalOrders}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Top Items</p>
          <p className="mt-2 text-2xl font-semibold text-gray-900">{topItems.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Avg Revenue / Day</p>
          <p className="mt-2 text-2xl font-semibold text-gray-900">
            ${dailySales.length ? (totals.totalRevenue / dailySales.length).toFixed(2) : "0.00"}
          </p>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Daily Sales">
          <div className="h-72 w-full">
            <ResponsiveContainer>
              <BarChart data={dailySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Bar dataKey="revenue" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Top Selling Items">
          <div className="space-y-3">
            {topItems.length === 0 && <p className="text-sm text-gray-500">No top-item data available.</p>}
            {topItems.map((item, index) => (
              <div key={`${item.name}-${index}`} className="flex items-center justify-between rounded-xl bg-gray-50 p-3">
                <span className="text-sm font-medium text-gray-700">{item.name || item.item}</span>
                <span className="text-sm text-gray-600">{item.orders || item.count || 0} orders</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;
