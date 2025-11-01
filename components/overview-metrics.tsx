"use client"

import { Activity, AlertCircle, Key, Zap } from "lucide-react"

const metrics = [
  {
    label: "Total Requests",
    value: "289.4K",
    change: "+12.5%",
    icon: Activity,
    color: "text-accent",
  },
  {
    label: "Active API Keys",
    value: "24",
    change: "+2",
    icon: Key,
    color: "text-success",
  },
  {
    label: "Error Rate",
    value: "0.8%",
    change: "-0.3%",
    icon: AlertCircle,
    color: "text-error",
  },
  {
    label: "Avg Latency",
    value: "245ms",
    change: "-15ms",
    icon: Zap,
    color: "text-warning",
  },
]

export function OverviewMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon
        return (
          <div key={metric.label} className="glass p-6 rounded-lg">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-text-muted text-sm font-medium">{metric.label}</p>
                <p className="text-2xl font-bold text-text mt-2">{metric.value}</p>
                <p className="text-xs text-success mt-2">{metric.change} from last week</p>
              </div>
              <Icon className={`${metric.color} opacity-80`} size={24} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
