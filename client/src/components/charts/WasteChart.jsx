import React from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { week: "W1", waste: 9.2 },
  { week: "W2", waste: 8.1 },
  { week: "W3", waste: 7.4 },
  { week: "W4", waste: 6.9 }
];

function WasteChart() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="week" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip />
          <Area type="monotone" dataKey="waste" stroke="#7c3aed" fill="#ddd6fe" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default WasteChart;
