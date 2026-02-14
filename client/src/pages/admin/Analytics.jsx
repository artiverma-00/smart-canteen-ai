import React, { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from "recharts";
import Loader from "../../components/ui/Loader";

const revenueSeries = [
  { day: "Mon", revenue: 420 },
  { day: "Tue", revenue: 530 },
  { day: "Wed", revenue: 495 },
  { day: "Thu", revenue: 580 },
  { day: "Fri", revenue: 640 }
];

const topItems = [
  { name: "Paneer Bowl", sales: 120 },
  { name: "Veg Wrap", sales: 96 },
  { name: "Fruit Cup", sales: 72 }
];

const wasteData = [
  { name: "Used", value: 91 },
  { name: "Waste", value: 9 }
];

function Analytics() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [range, setRange] = useState("7d");

  useEffect(() => {
    let active = true;

    async function loadAnalytics() {
      try {
        setLoading(true);
        setError("");

        // TODO: Replace mock loading with analytics API calls
        await new Promise((resolve) => setTimeout(resolve, 350));
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load analytics.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadAnalytics();
    return () => {
      active = false;
    };
  }, [range]);

  if (loading) {
    return <Loader label="Loading analytics..." />;
  }

  return (
    <div className="space-y-6 bg-gray-50">
      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 shadow-md">{error}</div>}

      <div className="rounded-2xl bg-white p-6 shadow-md">
        <label className="text-sm font-medium text-gray-700">Date Range</label>
        <select
          value={range}
          onChange={(event) => setRange(event.target.value)}
          className="ml-3 rounded-xl border border-gray-200 px-3 py-2 text-sm"
        >
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="90d">Last 90 Days</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <p className="text-sm text-gray-500">Revenue (Week)</p>
          <p className="mt-2 text-2xl font-semibold text-gray-900">$2,665</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <p className="text-sm text-gray-500">Orders (Week)</p>
          <p className="mt-2 text-2xl font-semibold text-gray-900">348</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <p className="text-sm text-gray-500">Average Order</p>
          <p className="mt-2 text-2xl font-semibold text-gray-900">$7.65</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <p className="text-sm text-gray-500">Waste %</p>
          <p className="mt-2 text-2xl font-semibold text-red-600">9%</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h3 className="mb-3 text-lg font-semibold text-gray-900">Revenue Chart</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer>
              <BarChart data={revenueSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Bar dataKey="revenue" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h3 className="mb-3 text-lg font-semibold text-gray-900">Top Items</h3>
          <div className="space-y-3">
            {topItems.map((item) => (
              <div key={item.name} className="flex items-center justify-between rounded-xl bg-gray-50 p-3">
                <span className="text-sm font-medium text-gray-700">{item.name}</span>
                <span className="text-sm text-gray-600">{item.sales} sold</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-md">
        <h3 className="mb-3 text-lg font-semibold text-gray-900">Waste Distribution</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={wasteData} dataKey="value" nameKey="name" outerRadius={100}>
                <Cell fill="#6366f1" />
                <Cell fill="#ef4444" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
