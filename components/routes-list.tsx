"use client"

import { Trash2, Shield, Lock } from "lucide-react"

interface Route {
  id: string
  name: string
  path: string
  target_url: string
  rate_limit: number
  auth_type: string
  created_at: string
}

export function RoutesList({ routes, onDelete }: { routes: Route[]; onDelete: (id: string) => void }) {
  const getAuthIcon = (authType: string) => {
    switch (authType) {
      case "jwt":
        return <Lock size={16} className="text-accent" />
      case "oauth2":
        return <Shield size={16} className="text-warning" />
      default:
        return null
    }
  }

  return (
    <div className="glass rounded-lg overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-4 px-6 text-text-muted font-medium">Route Name</th>
            <th className="text-left py-4 px-6 text-text-muted font-medium">Path</th>
            <th className="text-left py-4 px-6 text-text-muted font-medium">Target URL</th>
            <th className="text-left py-4 px-6 text-text-muted font-medium">Rate Limit</th>
            <th className="text-left py-4 px-6 text-text-muted font-medium">Auth</th>
            <th className="text-left py-4 px-6 text-text-muted font-medium">Created</th>
            <th className="text-right py-4 px-6 text-text-muted font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {routes.map((route) => (
            <tr key={route.id} className="border-b border-border/50 hover:bg-surface-light/30 transition-colors">
              <td className="py-4 px-6 text-text font-medium">{route.name}</td>
              <td className="py-4 px-6 text-text-muted font-mono text-sm">{route.path}</td>
              <td className="py-4 px-6 text-text-muted text-sm truncate">{route.target_url}</td>
              <td className="py-4 px-6 text-text">{route.rate_limit.toLocaleString()} req/s</td>
              <td className="py-4 px-6">
                <div className="flex items-center gap-2">
                  {getAuthIcon(route.auth_type)}
                  <span className="text-text text-sm capitalize">{route.auth_type}</span>
                </div>
              </td>
              <td className="py-4 px-6 text-text-muted text-sm">{route.created_at}</td>
              <td className="py-4 px-6 text-right">
                <button
                  onClick={() => onDelete(route.id)}
                  className="p-2 hover:bg-error/20 rounded-lg transition-colors text-error"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
