import { type NextRequest, NextResponse } from "next/server"
import * as jose from "jose"

// Mock user database - in production, query PostgreSQL
const users = [
  { id: "1", username: "admin", password: "demo", role: "admin" },
  { id: "2", username: "viewer", password: "demo", role: "viewer" },
]

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "demo-secret-key-change-in-production")

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    // Find user
    const user = users.find((u) => u.username === username && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Generate JWT token
    const token = await new jose.SignJWT({
      userId: user.id,
      username: user.username,
      role: user.role,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("24h")
      .sign(secret)

    return NextResponse.json({ token, user: { id: user.id, username: user.username, role: user.role } })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
