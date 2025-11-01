"use client"

import { Copy, Trash2, CheckCircle } from "lucide-react"
import { useState } from "react"

interface ApiKey {
  id: string
  name: string
  key: string
  created_at: string
  expires_at: string | null
  usage_limit: number
  usage_count: number
  is_active: boolean
}

export function ApiKeysList({ keys, onRevoke }: { keys: ApiKey[]; onRevoke: (id: string) => void }) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (key: string, id: string) => {
    navigator.clipboard.writeText(key)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const getUsagePercentage = (used: number, limit: number) => {
    return Math.round((used / limit) * 100)
  }

  return (
    <div className="space-y-4">
      {keys.length === 0 ? (
        <div className="glass p-12 rounded-lg text-center">
          <p className="text-text-muted">No API keys yet. Create one to get started.</p>
        </div>
      ) : (
        keys.map((key) => {
          const usagePercentage = getUsagePercentage(key.usage_count, key.usage_limit)
          const isExpired = key.expires_at && new Date(key.expires_at) < new Date()

          return (
            <div key={key.id} className="glass p-6 rounded-lg">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-text">{key.name}</h3>
                    {key.is_active ? (
                      <span className="px-2 py-1 rounded-full bg-success/20 text-success text-xs font-medium">
                        Active
                      </span>
                    ) : (
                      <span className="px-2 py-1 rounded-full bg-error/20 text-error text-xs font-medium">Revoked</span>
                    )}
                    {isExpired && (
                      <span className="px-2 py-1 rounded-full bg-warning/20 text-warning text-xs font-medium">
                        Expired
                      </span>
                    )}
                  </div>
                  <p className="text-text-muted text-sm">Created {key.created_at}</p>
                </div>
                {key.is_active && (
                  <button
                    onClick={() => onRevoke(key.id)}
                    className="p-2 hover:bg-error/20 rounded-lg transition-colors text-error"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 p-3 bg-surface-light/50 rounded-lg">
                  <code className="flex-1 text-sm text-text font-mono">{key.key}</code>
                  <button
                    onClick={() => handleCopy(key.key, key.id)}
                    className="p-2 hover:bg-surface-light rounded transition-colors"
                  >
                    {copiedId === key.id ? (
                      <CheckCircle size={18} className="text-success" />
                    ) : (
                      <Copy size={18} className="text-text-muted" />
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-text-muted text-sm mb-2">Usage</p>
                    <div className="w-full bg-surface-light/50 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          usagePercentage > 80 ? "bg-error" : usagePercentage > 50 ? "bg-warning" : "bg-success"
                        }`}
                        style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                      />
                    </div>
                    <p className="text-text-muted text-xs mt-1">
                      {key.usage_count.toLocaleString()} / {key.usage_limit.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-text-muted text-sm mb-2">Expires</p>
                    <p className="text-text font-medium">
                      {key.expires_at ? new Date(key.expires_at).toLocaleDateString() : "Never"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
