"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { time: "00:00", errors: 0.2 },
  { time: "04:00", errors: 0.5 },
  { time: "08:00", errors: 0.1 },
  { time: "12:00", errors: 1.2 },
  { time: "16:00", errors: 0.8 },
  { time: "20:00", errors: 0.3 },
  { time: "24:00", errors: 0.6 },
]

export function ErrorRateChart() {
  return (
    <div className="glass p-6 rounded-lg">
      <h2 className="text-lg font-semibold text-text mb-4">Error Rate (24h)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
          <XAxis dataKey="time" stroke="#cbd5e1" />
          <YAxis stroke="#cbd5e1" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "1px solid #475569",
              borderRadius: "0.5rem",
            }}
          />
          <Area type="monotone" dataKey="errors" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
