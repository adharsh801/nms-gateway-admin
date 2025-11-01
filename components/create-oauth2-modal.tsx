"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"

export function CreateOAuth2Modal({
  onClose,
  onCreate,
}: {
  onClose: () => void
  onCreate: (client: any) => void
}) {
  const [formData, setFormData] = useState({
    name: "",
    redirect_uri: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newClient = {
      id: Math.random().toString(36).substring(7),
      name: formData.name,
      client_id: `client_${Math.random().toString(36).substring(2, 15)}`,
      redirect_uri: formData.redirect_uri,
      created_at: new Date().toISOString().split("T")[0],
    }

    onCreate(newClient)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="glass p-6 rounded-lg max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-text">Register OAuth2 Client</h2>
          <button onClick={onClose} className="p-1 hover:bg-surface-light rounded transition-colors">
            <X size={20} className="text-text-muted" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">Application Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Mobile App"
              className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Redirect URI</label>
            <input
              type="url"
              value={formData.redirect_uri}
              onChange={(e) => setFormData({ ...formData, redirect_uri: e.target.value })}
              placeholder="https://app.example.com/callback"
              className="w-full px-3 py-2 bg-surface-light border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
              required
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
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
