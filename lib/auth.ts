import * as jose from "jose"

export interface AuthUser {
  userId: string
  username: string
  role: "admin" | "viewer"
}

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "demo-secret-key-change-in-production")

export async function generateToken(user: AuthUser): Promise<string> {
  return await new jose.SignJWT(user).setProtectedHeader({ alg: "HS256" }).setExpirationTime("24h").sign(secret)
}

export async function verifyToken(token: string): Promise<AuthUser | null> {
  try {
    const verified = await jose.jwtVerify(token, secret)
    return verified.payload as AuthUser
  } catch (error) {
    return null
  }
}

export function decodeToken(token: string): AuthUser | null {
  try {
    const decoded = jose.decodeJwt(token)
    return decoded as AuthUser
  } catch (error) {
    return null
  }
}
