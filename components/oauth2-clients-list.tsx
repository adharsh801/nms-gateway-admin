"use client"

import { Trash2, Copy, CheckCircle } from "lucide-react"
import { useState } from "react"

interface OAuth2Client {
  id: string
  name: string
  client_id: string
  redirect_uri: string
  created_at: string
}

export function OAuth2ClientsList({
  clients,
  onDelete,
}: {
  clients: OAuth2Client[]
  onDelete: (id: string) => void
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-4">
      {clients.length === 0 ? (
        <div className="glass p-12 rounded-lg text-center">
          <p className="text-text-muted">No OAuth2 clients registered yet.</p>
        </div>
      ) : (
        clients.map((client) => (
          <div key={client.id} className="glass p-6 rounded-lg">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-text mb-1">{client.name}</h3>
                <p className="text-text-muted text-sm">Created {client.created_at}</p>
              </div>
              <button
                onClick={() => onDelete(client.id)}
                className="p-2 hover:bg-error/20 rounded-lg transition-colors text-error"
              >
                <Trash2 size={20} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-text-muted text-sm mb-2">Client ID</p>
                <div className="flex items-center gap-2 p-3 bg-surface-light/50 rounded-lg">
                  <code className="flex-1 text-sm text-text font-mono">{client.client_id}</code>
                  <button
                    onClick={() => handleCopy(client.client_id, `id-${client.id}`)}
                    className="p-2 hover:bg-surface-light rounded transition-colors"
                  >
                    {copiedId === `id-${client.id}` ? (
                      <CheckCircle size={18} className="text-success" />
                    ) : (
                      <Copy size={18} className="text-text-muted" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-text-muted text-sm mb-2">Redirect URI</p>
                <div className="flex items-center gap-2 p-3 bg-surface-light/50 rounded-lg">
                  <code className="flex-1 text-sm text-text font-mono">{client.redirect_uri}</code>
                  <button
                    onClick={() => handleCopy(client.redirect_uri, `uri-${client.id}`)}
                    className="p-2 hover:bg-surface-light rounded transition-colors"
                  >
                    {copiedId === `uri-${client.id}` ? (
                      <CheckCircle size={18} className="text-success" />
                    ) : (
                      <Copy size={18} className="text-text-muted" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
