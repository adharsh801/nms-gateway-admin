import Fastify from "fastify"
import cors from "@fastify/cors"
import jwt from "@fastify/jwt"
import { Pool } from "pg"
import { z } from "zod"

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/nms_gateway",
})

// Initialize Fastify
const fastify = Fastify({
  logger: true,
})

// Register plugins
fastify.register(cors, { origin: true })
fastify.register(jwt, {
  secret: process.env.JWT_SECRET || "demo-secret-key-change-in-production",
})

// Middleware for JWT verification
fastify.decorate("authenticate", async (request: any, reply: any) => {
  try {
    await request.jwtVerify()
  } catch (err) {
    reply.code(401).send({ error: "Unauthorized" })
  }
})

// Validation schemas
const CreateApiKeySchema = z.object({
  name: z.string().min(1),
  usage_limit: z.number().optional(),
  expires_at: z.string().datetime().optional(),
})

const CreateRouteSchema = z.object({
  name: z.string().min(1),
  path: z.string().min(1),
  target_url: z.string().url(),
  rate_limit: z.number().default(1000),
  auth_type: z.enum(["jwt", "oauth2", "none"]).default("jwt"),
})

const CreateOAuth2ClientSchema = z.object({
  name: z.string().min(1),
  redirect_uri: z.string().url(),
})

// Health check
fastify.get("/health", async (request, reply) => {
  return { status: "ok", timestamp: new Date().toISOString() }
})

// Auth endpoints
fastify.post("/api/auth/login", async (request: any, reply) => {
  const { username, password } = request.body as { username: string; password: string }

  try {
    const result = await pool.query("SELECT id, username, role FROM users WHERE username = $1 LIMIT 1", [username])

    if (result.rows.length === 0) {
      return reply.code(401).send({ error: "Invalid credentials" })
    }

    const user = result.rows[0]
    const token = fastify.jwt.sign({ userId: user.id, username: user.username, role: user.role })

    return { token, user }
  } catch (error) {
    return reply.code(500).send({ error: "Internal server error" })
  }
})

fastify.post("/api/auth/verify", async (request: any, reply) => {
  try {
    await request.jwtVerify()
    return { valid: true, user: request.user }
  } catch (err) {
    return reply.code(401).send({ valid: false })
  }
})

// API Keys endpoints
fastify.get("/api/keys", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const result = await pool.query(
      "SELECT id, name, key, created_at, expires_at, usage_limit, usage_count, is_active FROM api_keys WHERE owner_id = $1 ORDER BY created_at DESC",
      [request.user.userId],
    )
    return result.rows
  } catch (error) {
    return reply.code(500).send({ error: "Failed to fetch API keys" })
  }
})

fastify.post("/api/keys", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const data = CreateApiKeySchema.parse(request.body)
    const key = `nms_key_${Math.random().toString(36).substring(2, 15)}`

    const result = await pool.query(
      "INSERT INTO api_keys (key, owner_id, name, usage_limit, expires_at) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [key, request.user.userId, data.name, data.usage_limit || null, data.expires_at || null],
    )

    return reply.code(201).send(result.rows[0])
  } catch (error: any) {
    return reply.code(400).send({ error: error.message })
  }
})

fastify.delete("/api/keys/:id", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const { id } = request.params
    await pool.query("UPDATE api_keys SET is_active = false WHERE id = $1 AND owner_id = $2", [id, request.user.userId])
    return { success: true }
  } catch (error) {
    return reply.code(500).send({ error: "Failed to revoke API key" })
  }
})

// Routes endpoints
fastify.get("/api/routes", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const result = await pool.query("SELECT * FROM routes ORDER BY created_at DESC")
    return result.rows
  } catch (error) {
    return reply.code(500).send({ error: "Failed to fetch routes" })
  }
})

fastify.post("/api/routes", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const data = CreateRouteSchema.parse(request.body)

    const result = await pool.query(
      "INSERT INTO routes (name, path, target_url, rate_limit, auth_type) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [data.name, data.path, data.target_url, data.rate_limit, data.auth_type],
    )

    return reply.code(201).send(result.rows[0])
  } catch (error: any) {
    return reply.code(400).send({ error: error.message })
  }
})

fastify.put("/api/routes/:id", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const { id } = request.params
    const data = CreateRouteSchema.partial().parse(request.body)

    const updates = Object.entries(data)
      .map(([key, value], index) => `${key} = $${index + 1}`)
      .join(", ")

    const result = await pool.query(
      `UPDATE routes SET ${updates}, updated_at = CURRENT_TIMESTAMP WHERE id = $${Object.keys(data).length + 1} RETURNING *`,
      [...Object.values(data), id],
    )

    return result.rows[0]
  } catch (error: any) {
    return reply.code(400).send({ error: error.message })
  }
})

fastify.delete("/api/routes/:id", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const { id } = request.params
    await pool.query("DELETE FROM routes WHERE id = $1", [id])
    return { success: true }
  } catch (error) {
    return reply.code(500).send({ error: "Failed to delete route" })
  }
})

// Logs endpoints
fastify.get("/api/logs", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const { limit = 50, offset = 0 } = request.query
    const result = await pool.query("SELECT * FROM logs ORDER BY timestamp DESC LIMIT $1 OFFSET $2", [limit, offset])
    return result.rows
  } catch (error) {
    return reply.code(500).send({ error: "Failed to fetch logs" })
  }
})

// Stats endpoints
fastify.get("/api/stats", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const stats = await Promise.all([
      pool.query("SELECT COUNT(*) as count FROM logs WHERE timestamp > NOW() - INTERVAL '24 hours'"),
      pool.query("SELECT COUNT(*) as count FROM api_keys WHERE is_active = true"),
      pool.query("SELECT AVG(latency_ms) as avg_latency FROM logs WHERE timestamp > NOW() - INTERVAL '24 hours'"),
      pool.query(
        "SELECT COUNT(*) as count FROM logs WHERE status_code >= 400 AND timestamp > NOW() - INTERVAL '24 hours'",
      ),
    ])

    return {
      total_requests: stats[0].rows[0].count,
      active_keys: stats[1].rows[0].count,
      avg_latency: Math.round(stats[2].rows[0].avg_latency || 0),
      error_count: stats[3].rows[0].count,
    }
  } catch (error) {
    return reply.code(500).send({ error: "Failed to fetch stats" })
  }
})

// OAuth2 Clients endpoints
fastify.get("/api/oauth2/clients", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const result = await pool.query(
      "SELECT id, client_id, name, redirect_uri, created_at FROM oauth2_clients WHERE owner_id = $1 ORDER BY created_at DESC",
      [request.user.userId],
    )
    return result.rows
  } catch (error) {
    return reply.code(500).send({ error: "Failed to fetch OAuth2 clients" })
  }
})

fastify.post("/api/oauth2/clients", { onRequest: [fastify.authenticate] }, async (request: any, reply) => {
  try {
    const data = CreateOAuth2ClientSchema.parse(request.body)
    const client_id = `client_${Math.random().toString(36).substring(2, 15)}`
    const client_secret = `secret_${Math.random().toString(36).substring(2, 15)}`

    const result = await pool.query(
      "INSERT INTO oauth2_clients (client_id, client_secret, redirect_uri, name, owner_id) VALUES ($1, $2, $3, $4, $5) RETURNING id, client_id, name, redirect_uri, created_at",
      [client_id, client_secret, data.redirect_uri, data.name, request.user.userId],
    )

    return reply.code(201).send({
      ...result.rows[0],
      client_secret: client_secret,
      note: "Save the client_secret securely. You will not be able to see it again.",
    })
  } catch (error: any) {
    return reply.code(400).send({ error: error.message })
  }
})

// Northbound NMS mock endpoints
fastify.get("/nbi/users", async (request, reply) => {
  return {
    users: [
      { id: 1, name: "John Doe", email: "john@example.com" },
      { id: 2, name: "Jane Smith", email: "jane@example.com" },
    ],
  }
})

fastify.get("/nbi/devices", async (request, reply) => {
  return {
    devices: [
      { id: 1, name: "Router-01", status: "online", ip: "192.168.1.1" },
      { id: 2, name: "Switch-01", status: "online", ip: "192.168.1.2" },
    ],
  }
})

fastify.get("/nbi/alarms", async (request, reply) => {
  return {
    alarms: [
      { id: 1, severity: "warning", message: "High CPU usage on Router-01" },
      { id: 2, severity: "info", message: "Device Switch-01 rebooted" },
    ],
  }
})

// Start server
const start = async () => {
  try {
    await fastify.listen({ port: 8080, host: "0.0.0.0" })
    console.log("Server running on http://0.0.0.0:8080")
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()
