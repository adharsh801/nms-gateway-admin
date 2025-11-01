"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { RoutesList } from "@/components/routes-list"
import { CreateRouteModal } from "@/components/create-route-modal"

export default function RoutesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [routes, setRoutes] = useState([
    {
      id: "1",
      name: "User Management",
      path: "/api/users",
      target_url: "http://nms-backend:8080/users",
      rate_limit: 1000,
      auth_type: "jwt",
      created_at: "2024-01-15",
    },
    {
      id: "2",
      name: "Device Discovery",
      path: "/api/devices",
      target_url: "http://nms-backend:8080/devices",
      rate_limit: 500,
      auth_type: "jwt",
      created_at: "2024-01-14",
    },
    {
      id: "3",
      name: "Alarm Events",
      path: "/api/alarms",
      target_url: "http://nms-backend:8080/alarms",
      rate_limit: 2000,
      auth_type: "oauth2",
      created_at: "2024-01-13",
    },
  ])

  const handleCreateRoute = (newRoute: any) => {
    setRoutes([newRoute, ...routes])
    setIsModalOpen(false)
  }

  const handleDeleteRoute = (id: string) => {
    setRoutes(routes.filter((r) => r.id !== id))
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">API Routes</h1>
          <p className="text-text-muted">Configure and manage northbound API routes</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-accent text-primary rounded-lg hover:bg-accent-light transition-colors font-medium"
        >
          <Plus size={20} />
          Add Route
        </button>
      </div>

      <RoutesList routes={routes} onDelete={handleDeleteRoute} />

      {isModalOpen && <CreateRouteModal onClose={() => setIsModalOpen(false)} onCreate={handleCreateRoute} />}
    </div>
  )
}
