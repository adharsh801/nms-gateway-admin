"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Key, Shield, Route, Settings, LogOut } from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/api-keys", label: "API Keys", icon: Key },
  { href: "/dashboard/oauth2", label: "OAuth2 Clients", icon: Shield },
  { href: "/dashboard/routes", label: "Routes", icon: Route },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 glass border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="gradient-text text-2xl font-bold">NMS Gateway</h1>
        <p className="text-text-muted text-sm mt-1">API Management</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-accent/20 text-accent border border-accent/30"
                  : "text-text-muted hover:bg-surface-light/50"
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-text-muted hover:bg-surface-light/50 transition-colors">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  )
}
