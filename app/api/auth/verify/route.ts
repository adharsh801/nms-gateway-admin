import { type NextRequest, NextResponse } from "next/server"
import * as jose from "jose"

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "demo-secret-key-change-in-production")

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ valid: false }, { status: 401 })
    }

    const token = authHeader.substring(7)

    const verified = await jose.jwtVerify(token, secret)

    return NextResponse.json({ valid: true, user: verified.payload })
  } catch (error) {
    return NextResponse.json({ valid: false }, { status: 401 })
  }
}
