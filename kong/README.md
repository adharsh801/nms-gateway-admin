# Kong API Gateway Configuration

This directory contains Kong configuration for the NMS Gateway API Gateway layer.

## Overview

Kong is used to:
- Route API requests to backend services
- Enforce rate limiting and security policies
- Log and monitor API traffic
- Manage authentication and authorization
- Load balance requests across backend instances

## Files

- `kong.yml` - Declarative configuration for services, routes, and plugins
- `docker-compose.override.yml` - Docker Compose configuration for Kong stack
- `setup-kong.sh` - Script to load configuration into Kong
- `prometheus-kong-config.yml` - Prometheus scrape configuration for Kong metrics

## Quick Start

### 1. Start Kong with Docker Compose

\`\`\`bash
docker-compose -f docker-compose.yml -f kong/docker-compose.override.yml up -d
\`\`\`

### 2. Load Configuration

\`\`\`bash
bash kong/setup-kong.sh
\`\`\`

### 3. Access Kong Admin UI

Open http://localhost:8002 in your browser

### 4. Test the Gateway

\`\`\`bash
# Test a route through Kong
curl http://localhost:8000/api/auth/login \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"demo"}'
\`\`\`

## Configuration Details

### Services

- **nms-backend**: Main backend service at http://nms-backend:8080
- **nms-northbound**: Northbound NMS API endpoints

### Routes

All API routes are configured with:
- Path-based routing
- Method-based routing
- Strip path disabled (preserves original path)
- Tags for organization

### Plugins

- **CORS**: Enable cross-origin requests
- **Rate Limiting**: 1000 req/min, 10000 req/hour
- **JWT**: Token validation for protected routes
- **HTTP Logging**: Log requests to external service
- **Request Size Limiting**: Max 128MB payload
- **Response Transformer**: Add custom headers

### Load Balancing

Kong uses round-robin load balancing with health checks:
- Active health checks every 10 seconds
- HTTP endpoint: /health
- Automatic failover on unhealthy targets

## Production Considerations

### Security

1. **Enable HTTPS/TLS**
   \`\`\`yaml
   ssl_cert_path: /path/to/cert.pem
   ssl_key_path: /path/to/key.pem
   \`\`\`

2. **Enable mTLS**
   - Configure client certificates
   - Enable certificate validation

3. **API Key Authentication**
   - Use Kong's key-auth plugin
   - Rotate keys regularly

### Monitoring

1. **Prometheus Metrics**
   - Kong exposes metrics on port 8001
   - Use provided prometheus config

2. **Logging**
   - Configure http-log plugin for centralized logging
   - Send logs to ELK stack or similar

3. **Alerting**
   - Set up alerts for high error rates
   - Monitor rate limit violations

### Performance

1. **Database**
   - Use managed PostgreSQL in production
   - Enable connection pooling

2. **Caching**
   - Enable response caching for GET requests
   - Configure cache TTL appropriately

3. **Clustering**
   - Deploy Kong in HA configuration
   - Use load balancer in front of Kong instances

## Troubleshooting

### Kong won't start

\`\`\`bash
# Check logs
docker logs kong-gateway

# Verify database connection
docker exec kong-gateway kong check
\`\`\`

### Routes not working

\`\`\`bash
# List all routes
curl http://localhost:8001/routes

# Check service health
curl http://localhost:8001/services/nms-backend/health
\`\`\`

### Rate limiting not working

\`\`\`bash
# Verify rate-limiting plugin
curl http://localhost:8001/plugins | jq '.data[] | select(.name=="rate-limiting")'
\`\`\`

## References

- [Kong Documentation](https://docs.konghq.com/)
- [Kong Admin API](https://docs.konghq.com/gateway/latest/admin-api/)
- [Kong Plugins](https://docs.konghq.com/hub/)
