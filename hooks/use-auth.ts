"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export interface User {
  userId: string
  username: string
  role: "admin" | "viewer"
}

export function useAuth() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const token = localStorage.getItem("token")

        if (!token) {
          setLoading(false)
          return
        }

        const response = await fetch("/api/auth/verify", {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          const data = await response.json()
          setUser(data.user)
        } else {
          localStorage.removeItem("token")
          router.push("/login")
        }
      } catch (err) {
        setError("Authentication failed")
        localStorage.removeItem("token")
      } finally {
        setLoading(false)
      }
    }

    verifyAuth()
  }, [router])

  const logout = () => {
    localStorage.removeItem("token")
    setUser(null)
    router.push("/login")
  }

  return { user, loading, error, logout }
}
