"use client"

import { ChevronRight } from "lucide-react"

const logs = [
  {
    id: 1,
    method: "GET",
    path: "/api/users",
    status: 200,
    latency: "145ms",
    timestamp: "2 min ago",
  },
  {
    id: 2,
    method: "POST",
    path: "/api/devices",
    status: 201,
    latency: "234ms",
    timestamp: "5 min ago",
  },
  {
    id: 3,
    method: "GET",
    path: "/api/alarms",
    status: 200,
    latency: "89ms",
    timestamp: "8 min ago",
  },
  {
    id: 4,
    method: "PUT",
    path: "/api/metrics",
    status: 200,
    latency: "312ms",
    timestamp: "12 min ago",
  },
]

export function RecentLogs() {
  return (
    <div className="glass p-6 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text">Recent Requests</h2>
        <button className="text-accent hover:text-accent-light transition-colors flex items-center gap-1">
          View all <ChevronRight size={16} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-text-muted font-medium">Method</th>
              <th className="text-left py-3 px-4 text-text-muted font-medium">Path</th>
              <th className="text-left py-3 px-4 text-text-muted font-medium">Status</th>
              <th className="text-left py-3 px-4 text-text-muted font-medium">Latency</th>
              <th className="text-left py-3 px-4 text-text-muted font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b border-border/50 hover:bg-surface-light/30 transition-colors">
                <td className="py-3 px-4">
                  <span className="px-2 py-1 rounded bg-accent/20 text-accent text-xs font-semibold">{log.method}</span>
                </td>
                <td className="py-3 px-4 text-text">{log.path}</td>
                <td className="py-3 px-4">
                  <span className="text-success font-medium">{log.status}</span>
                </td>
                <td className="py-3 px-4 text-text-muted">{log.latency}</td>
                <td className="py-3 px-4 text-text-muted">{log.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
