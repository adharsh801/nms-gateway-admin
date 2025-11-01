import { type NextRequest, NextResponse } from "next/server"
import * as jose from "jose"

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "demo-secret-key-change-in-production")

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Allow login page and public routes
  if (pathname === "/login" || pathname === "/") {
    return NextResponse.next()
  }

  // Protect dashboard routes
  if (pathname.startsWith("/dashboard")) {
    const token = request.cookies.get("token")?.value

    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url))
    }

    try {
      await jose.jwtVerify(token, secret)
      return NextResponse.next()
    } catch (error) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/:path*"],
}
