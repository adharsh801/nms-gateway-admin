"use client"

import { OverviewMetrics } from "@/components/overview-metrics"
import { RequestsChart } from "@/components/requests-chart"
import { ErrorRateChart } from "@/components/error-rate-chart"
import { RecentLogs } from "@/components/recent-logs"

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Overview</h1>
        <p className="text-text-muted">Monitor your API Gateway performance and metrics</p>
      </div>

      <OverviewMetrics />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RequestsChart />
        <ErrorRateChart />
      </div>

      <RecentLogs />
    </div>
  )
}
