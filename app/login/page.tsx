"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Lock, Mail } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ username: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Invalid credentials")
      }

      const { token } = await response.json()
      localStorage.setItem("token", token)
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary-light to-primary-lighter flex items-center justify-center p-4">
      <div className="glass p-8 rounded-lg max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="gradient-text text-3xl font-bold mb-2">NMS Gateway</h1>
          <p className="text-text-muted">Secure API Management Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">Username</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-text-muted" size={20} />
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                placeholder="admin"
                className="w-full pl-10 pr-4 py-2 bg-surface-light border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-text-muted" size={20} />
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2 bg-surface-light border border-border rounded-lg text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
            </div>
          </div>

          {error && <div className="p-3 bg-error/20 border border-error/30 rounded-lg text-error text-sm">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-accent text-primary rounded-lg hover:bg-accent-light transition-colors font-medium disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-text-muted text-sm text-center mb-3">Demo Credentials</p>
          <div className="space-y-2 text-xs text-text-muted">
            <p>
              Username: <span className="text-accent">admin</span>
            </p>
            <p>
              Password: <span className="text-accent">demo</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
