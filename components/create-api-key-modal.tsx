"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"

export function CreateApiKeyModal({
  onClose,
  onCreate,
}: {
  onClose: () => void
  onCreate: (key: any) => void
}) {
  const [formData, setFormData] = useState({
    name: "",
    usage_limit: 10000,
    expires_in_days: 90,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newKey = {
      id: Math.random().toString(36).substring(7),
      name: formData.name,
      key: `nms_key_${Math.random().toString(36).substring(2, 15)}`,
      created_at: new Date().toISOString().split("T")[0],
      expires_at: new Date(Date.now() + formData.expires_in_days * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      usage_limit: formData.usage_limit,
      usage_count: 0,
      is_active: true,
    }

    onCreate(newKey)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="glass p-6 rounded-lg max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-text">Create API Key</h2>
          <button onClick={onClose} className="p-1 hover:bg-surface-light rounded transition-colors">
            <X size={20} className="text-text-muted" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">Key Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Production API Key"
              className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Usage Limit</label>
            <input
              type="number"
              value={formData.usage_limit}
              onChange={(e) => setFormData({ ...formData, usage_limit: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Expires In (days)</label>
            <input
              type="number"
              value={formData.expires_in_days}
              onChange={(e) => setFormData({ ...formData, expires_in_days: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-accent"
            />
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
