# Secure NMS Gateway

A production-grade API Gateway Management Dashboard for exposing secure Northbound APIs from a Network Management System (NMS). Built with Next.js, Fastify, PostgreSQL, Kong, and comprehensive monitoring.

## Overview

The Secure NMS Gateway provides:

- **Modern Admin Dashboard**: Responsive Next.js interface with glassmorphism design
- **API Gateway Management**: Create, configure, and manage API routes with rate limiting
- **Security**: JWT authentication with Keycloak OAuth2 integration
- **API Key Management**: Create, revoke, and track API key usage
- **OAuth2 Support**: Register and manage OAuth2 client applications
- **Comprehensive Monitoring**: Prometheus metrics, Grafana dashboards, and alerting
- **Production Ready**: Docker Compose setup with health checks and persistent storage

## Architecture

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                     Client Applications                      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────┐
        │   Kong API Gateway (8000)      │
        │  - Rate Limiting               │
        │  - JWT Validation              │
        │  - Request Logging             │
        └────────────┬───────────────────┘
                     │
        ┌────────────┴──────────────────┐
        │                               │
        ▼                               ▼
┌──────────────────┐          ┌──────────────────┐
│  Frontend (3000) │          │ Backend API      │
│  - Dashboard     │          │ (8080)           │
│  - Management UI │          │ - Route CRUD     │
│  - Monitoring    │          │ - Key Management │
└──────────────────┘          │ - OAuth2 Clients │
                              │ - Logs & Stats   │
                              └────────┬─────────┘
                                       │
                              ┌────────▼─────────┐
                              │  PostgreSQL      │
                              │  - Users         │
                              │  - API Keys      │
                              │  - Routes        │
                              │  - Logs          │
                              └──────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Monitoring Stack                          │
├─────────────────────────────────────────────────────────────┤
│  Prometheus (9090) → Grafana (3001) → Alertmanager (9093)  │
│  - Metrics Collection  - Dashboards  - Alert Routing        │
└─────────────────────────────────────────────────────────────┘
\`\`\`

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Git

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/nms-gateway.git
   cd nms-gateway
   \`\`\`

2. **Start all services**
   \`\`\`bash
   bash scripts/start.sh
   \`\`\`

3. **Access the dashboard**
   - Frontend: http://localhost:3000
   - Login with: `admin` / `demo`

### Stop Services

\`\`\`bash
bash scripts/stop.sh
\`\`\`

## Services & Ports

| Service | Port | URL | Purpose |
|---------|------|-----|---------|
| Frontend | 3000 | http://localhost:3000 | Admin Dashboard |
| Backend API | 8080 | http://localhost:8080 | REST API |
| Kong Proxy | 8000 | http://localhost:8000 | API Gateway |
| Kong Admin | 8001 | http://localhost:8001 | Kong Admin API |
| Kong Dashboard | 8002 | http://localhost:8002 | Kong UI |
| PostgreSQL | 5432 | localhost:5432 | Database |
| Prometheus | 9090 | http://localhost:9090 | Metrics DB |
| Grafana | 3001 | http://localhost:3001 | Dashboards |
| Alertmanager | 9093 | http://localhost:9093 | Alerts |

## Features

### API Key Management
- Create API keys with expiry dates and usage limits
- Track usage and revoke keys
- Copy keys to clipboard
- Visual usage indicators

### Route Management
- Define API routes with target URLs
- Configure rate limits per route
- Choose authentication type (JWT, OAuth2, None)
- View route creation timestamps

### OAuth2 Clients
- Register OAuth2 applications
- Generate client credentials
- Manage redirect URIs
- Secure credential storage

### Monitoring & Analytics
- Real-time request metrics
- Error rate tracking
- Latency percentiles (P50, P95, P99)
- Request distribution by status code
- System resource monitoring

### Security
- JWT-based authentication
- Keycloak OAuth2 integration
- Role-based access control (Admin/Viewer)
- Rate limiting at gateway level
- Request validation and sanitization

## Configuration

### Environment Variables

Create a `.env` file:

\`\`\`env
# JWT Configuration
JWT_SECRET=your-secret-key-change-in-production

# Keycloak OAuth2
KEYCLOAK_URL=https://keycloak.example.com
KEYCLOAK_REALM=nms-gateway
KEYCLOAK_CLIENT_ID=nms-gateway-client
KEYCLOAK_CLIENT_SECRET=your-client-secret

# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/nms_gateway

# API
NEXT_PUBLIC_API_URL=http://localhost:8080
NODE_ENV=development
\`\`\`

### Database Schema

The database includes tables for:
- `users` - Admin users with roles
- `api_keys` - API key management
- `routes` - API route definitions
- `logs` - Request logs
- `oauth2_clients` - OAuth2 applications

### Kong Configuration

Kong configuration is in `kong/kong.yml`:
- Services and routes
- Rate limiting policies
- JWT validation
- CORS settings
- Request/response transformations

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/verify` - Token verification

### API Keys
- `GET /api/keys` - List API keys
- `POST /api/keys` - Create API key
- `DELETE /api/keys/:id` - Revoke API key

### Routes
- `GET /api/routes` - List routes
- `POST /api/routes` - Create route
- `PUT /api/routes/:id` - Update route
- `DELETE /api/routes/:id` - Delete route

### OAuth2
- `GET /api/oauth2/clients` - List clients
- `POST /api/oauth2/clients` - Register client

### Monitoring
- `GET /api/logs` - Request logs
- `GET /api/stats` - Aggregated statistics

### Northbound NMS
- `GET /nbi/users` - User management
- `GET /nbi/devices` - Device discovery
- `GET /nbi/alarms` - Alarm events

## Monitoring & Alerts

### Grafana Dashboards

**NMS Gateway Overview**
- Request rate (5m average)
- Error rate gauge
- Latency percentiles
- Status code distribution

### Alert Rules

**Critical Alerts**
- High error rate (>5%)
- Database connection pool exhausted
- Kong upstream unhealthy
- Low disk space (<10%)

**Warning Alerts**
- High latency (P95 > 1s)
- Rate limit exceeded
- Slow queries detected
- High CPU/memory usage

### Notification Channels

Configure in `monitoring/alertmanager.yml`:
- Slack
- PagerDuty
- Email
- Custom webhooks

## Production Deployment

### Security Checklist

- [ ] Change JWT_SECRET to a strong random value
- [ ] Configure Keycloak for OAuth2
- [ ] Enable HTTPS/TLS for all services
- [ ] Set up mTLS between services
- [ ] Configure firewall rules
- [ ] Enable database encryption
- [ ] Set up regular backups
- [ ] Configure log aggregation
- [ ] Enable audit logging

### Performance Optimization

- [ ] Use managed PostgreSQL database
- [ ] Deploy Kong in HA configuration
- [ ] Enable response caching
- [ ] Configure CDN for static assets
- [ ] Set up database connection pooling
- [ ] Enable Prometheus remote storage
- [ ] Configure Grafana for high availability

### Monitoring & Alerting

- [ ] Configure Slack/PagerDuty integration
- [ ] Set up log aggregation (ELK/Loki)
- [ ] Enable distributed tracing
- [ ] Configure backup alerts
- [ ] Set up SLA monitoring

## Troubleshooting

### Services won't start

\`\`\`bash
# Check Docker daemon
docker ps

# View logs
docker-compose logs

# Rebuild images
docker-compose build --no-cache
\`\`\`

### Database connection errors

\`\`\`bash
# Check PostgreSQL
docker-compose logs postgres

# Verify connection
docker exec nms-postgres psql -U postgres -d nms_gateway -c "SELECT 1"
\`\`\`

### Kong routes not working

\`\`\`bash
# List Kong routes
curl http://localhost:8001/routes

# Check service health
curl http://localhost:8001/services/nms-backend/health
\`\`\`

### Grafana dashboards not loading

\`\`\`bash
# Verify Prometheus connection
curl http://prometheus:9090/-/healthy

# Check Grafana logs
docker-compose logs grafana
\`\`\`

## Development

### Local Development

\`\`\`bash
# Install dependencies
npm install

# Run frontend in dev mode
npm run dev

# Run backend in dev mode
cd backend && npm run dev
\`\`\`

### Database Migrations

\`\`\`bash
# Run migrations
docker exec nms-postgres psql -U postgres -d nms_gateway -f /scripts/01-init-schema.sql
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- GitHub Issues: https://github.com/yourusername/nms-gateway/issues
- Documentation: https://github.com/yourusername/nms-gateway/wiki

## Roadmap

- [ ] Multi-tenancy support
- [ ] Advanced analytics and reporting
- [ ] API versioning management
- [ ] GraphQL support
- [ ] WebSocket support
- [ ] Custom plugin system
- [ ] Kubernetes deployment templates
- [ ] Terraform infrastructure as code

## Acknowledgments

Built with:
- [Next.js](https://nextjs.org/)
- [Fastify](https://www.fastify.io/)
- [Kong](https://konghq.com/)
- [PostgreSQL](https://www.postgresql.org/)
- [Prometheus](https://prometheus.io/)
- [Grafana](https://grafana.com/)
