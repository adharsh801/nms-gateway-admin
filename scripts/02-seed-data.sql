-- Seed demo users
INSERT INTO users (username, password_hash, role) VALUES
  ('admin', '$2b$10$demo_hash_admin', 'admin'),
  ('viewer', '$2b$10$demo_hash_viewer', 'viewer')
ON CONFLICT (username) DO NOTHING;

-- Get admin user ID for seeding
WITH admin_user AS (
  SELECT id FROM users WHERE username = 'admin' LIMIT 1
)
INSERT INTO api_keys (key, owner_id, name, expires_at, usage_limit)
SELECT 
  'nms_key_' || gen_random_uuid()::text,
  admin_user.id,
  'Demo API Key',
  CURRENT_TIMESTAMP + INTERVAL '90 days',
  10000
FROM admin_user
ON CONFLICT (key) DO NOTHING;

-- Seed demo routes
INSERT INTO routes (name, path, target_url, rate_limit, auth_type) VALUES
  ('User Management', '/api/users', 'http://nms-backend:8080/users', 1000, 'jwt'),
  ('Device Discovery', '/api/devices', 'http://nms-backend:8080/devices', 500, 'jwt'),
  ('Alarm Events', '/api/alarms', 'http://nms-backend:8080/alarms', 2000, 'oauth2'),
  ('Performance Metrics', '/api/metrics', 'http://nms-backend:8080/metrics', 5000, 'jwt')
ON CONFLICT (path) DO NOTHING;

-- Seed demo logs
WITH route_data AS (
  SELECT id FROM routes LIMIT 1
),
key_data AS (
  SELECT id FROM api_keys LIMIT 1
)
INSERT INTO logs (route_id, api_key_id, status_code, latency_ms, method, path)
SELECT
  route_data.id,
  key_data.id,
  200,
  (random() * 500)::integer,
  'GET',
  '/api/users'
FROM route_data, key_data
UNION ALL
SELECT
  route_data.id,
  key_data.id,
  201,
  (random() * 300)::integer,
  'POST',
  '/api/users'
FROM route_data, key_data;
