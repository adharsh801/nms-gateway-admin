"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"

export function CreateRouteModal({
  onClose,
  onCreate,
}: {
  onClose: () => void
  onCreate: (route: any) => void
}) {
  const [formData, setFormData] = useState({
    name: "",
    path: "",
    target_url: "",
    rate_limit: 1000,
    auth_type: "jwt",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newRoute = {
      id: Math.random().toString(36).substring(7),
      ...formData,
      created_at: new Date().toISOString().split("T")[0],
    }

    onCreate(newRoute)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="glass p-6 rounded-lg max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-text">Add API Route</h2>
          <button onClick={onClose} className="p-1 hover:bg-surface-light rounded transition-colors">
            <X size={20} className="text-text-muted" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">Route Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., User Management"
              className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Path</label>
            <input
              type="text"
              value={formData.path}
              onChange={(e) => setFormData({ ...formData, path: e.target.value })}
              placeholder="/api/users"
              className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Target URL</label>
            <input
              type="url"
              value={formData.target_url}
              onChange={(e) => setFormData({ ...formData, target_url: e.target.value })}
              placeholder="http://backend:8080/users"
              className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Rate Limit (req/s)</label>
            <input
              type="number"
              value={formData.rate_limit}
              onChange={(e) => setFormData({ ...formData, rate_limit: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Authentication Type</label>
            <select
              value={formData.auth_type}
              onChange={(e) => setFormData({ ...formData, auth_type: e.target.value })}
              className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="jwt">JWT</option>
              <option value="oauth2">OAuth2</option>
              <option value="none">None</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded-lg text-text hover:bg-surface-light transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-accent text-primary rounded-lg hover:bg-accent-light transition-colors font-medium"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
