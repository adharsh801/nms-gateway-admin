"use client"

import { Bell, User, Moon, Sun } from "lucide-react"
import { useState } from "react"

export function Navbar() {
  const [isDark, setIsDark] = useState(true)

  return (
    <nav className="h-16 glass border-b border-border flex items-center justify-between px-6">
      <div className="flex-1" />

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-surface-light/50 rounded-lg transition-colors">
          <Bell size={20} className="text-text-muted" />
        </button>

        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 hover:bg-surface-light/50 rounded-lg transition-colors"
        >
          {isDark ? <Sun size={20} className="text-text-muted" /> : <Moon size={20} className="text-text-muted" />}
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right">
            <p className="text-sm font-medium text-text">Admin User</p>
            <p className="text-xs text-text-muted">Administrator</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <User size={20} className="text-accent" />
          </div>
        </div>
      </div>
    </nav>
  )
}
