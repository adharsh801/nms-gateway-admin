"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { time: "00:00", requests: 2400 },
  { time: "04:00", requests: 1398 },
  { time: "08:00", requests: 9800 },
  { time: "12:00", requests: 3908 },
  { time: "16:00", requests: 4800 },
  { time: "20:00", requests: 3800 },
  { time: "24:00", requests: 4300 },
]

export function RequestsChart() {
  return (
    <div className="glass p-6 rounded-lg">
      <h2 className="text-lg font-semibold text-text mb-4">Requests (24h)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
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
          <Line type="monotone" dataKey="requests" stroke="#06b6d4" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
