# Architecture Documentation

## System Design

### Frontend Layer (Next.js)

**Technology Stack**
- Next.js 14 with App Router
- React 19 with TypeScript
- Tailwind CSS v4 with custom design tokens
- Recharts for data visualization
- Lucide icons

**Key Components**
- Dashboard pages for API management
- Real-time metrics and charts
- Modal dialogs for CRUD operations
- Responsive sidebar navigation
- Dark/light mode support

**Authentication**
- JWT token-based authentication
- Client-side token storage
- Middleware for route protection
- Automatic token refresh

### Backend Layer (Fastify)

**Technology Stack**
- Fastify web framework
- PostgreSQL database
- Zod for validation
- JWT for authentication
- CORS support

**API Structure**
- RESTful endpoints
- Input validation with Zod
- Error handling middleware
- JWT authentication middleware
- Request logging

**Database Schema**
- Users table with roles
- API keys with expiry tracking
- Routes with rate limiting config
- Request logs for analytics
- OAuth2 clients storage

### API Gateway Layer (Kong)

**Configuration**
- Declarative YAML configuration
- Service and route definitions
- Plugin management
- Consumer and ACL setup
- Load balancing configuration

**Plugins**
- CORS for cross-origin requests
- Rate limiting (1000 req/min)
- JWT validation
- HTTP logging
- Request size limiting
- Response transformation

### Monitoring Stack

**Prometheus**
- Time-series metrics database
- 15-second scrape interval
- 30-day data retention
- Alert rule evaluation

**Grafana**
- Dashboard visualization
- Prometheus datasource
- Pre-built NMS Gateway dashboard
- Custom alert notifications

**Exporters**
- PostgreSQL exporter for database metrics
- Node exporter for system metrics
- cAdvisor for container metrics

## Data Flow

### Request Flow

1. Client sends request to Kong proxy (8000)
2. Kong validates JWT token
3. Kong applies rate limiting
4. Kong routes to backend service
5. Backend processes request
6. Response returned through Kong
7. Metrics recorded in Prometheus

### Authentication Flow

1. User submits credentials on login page
2. Frontend calls `/api/auth/login`
3. Backend validates credentials
4. JWT token generated and returned
5. Token stored in localStorage
6. Token included in subsequent requests
7. Middleware verifies token validity

### Monitoring Flow

1. Services expose metrics endpoints
2. Prometheus scrapes metrics every 15s
3. Alert rules evaluated every 30s
4. Alerts sent to Alertmanager
5. Alertmanager routes to notification channels
6. Grafana queries Prometheus for dashboards

## Security Architecture

### Authentication & Authorization

- JWT tokens with 24-hour expiry
- Role-based access control (Admin/Viewer)
- Keycloak OAuth2 integration ready
- Secure password hashing

### API Security

- Rate limiting at gateway level
- Request size limiting
- CORS validation
- Input validation with Zod
- SQL injection prevention via parameterized queries

### Network Security

- Services communicate over internal network
- Database credentials in environment variables
- TLS/HTTPS ready for production
- mTLS support for service-to-service communication

## Scalability Considerations

### Horizontal Scaling

- Stateless backend services
- Load balancing via Kong
- Database connection pooling
- Prometheus remote storage support

### Performance Optimization

- Response caching in Kong
- Database query optimization
- Metrics aggregation
- Efficient data structures

### High Availability

- Multiple Kong instances
- Database replication
- Prometheus HA setup
- Grafana redundancy

## Deployment Architecture

### Development

- Single Docker Compose stack
- All services on local machine
- SQLite or local PostgreSQL
- Development logging

### Production

- Kubernetes deployment
- Managed database service
- Load balancer in front
- Separate monitoring cluster
- Centralized logging
- Distributed tracing

## Technology Decisions

### Why Next.js?

- Server-side rendering for SEO
- API routes for backend
- Built-in optimization
- Great developer experience
- TypeScript support

### Why Fastify?

- High performance
- Low overhead
- Plugin ecosystem
- TypeScript support
- Excellent for microservices

### Why Kong?

- Industry standard API gateway
- Declarative configuration
- Rich plugin ecosystem
- Excellent documentation
- Production proven

### Why PostgreSQL?

- ACID compliance
- JSON support
- Excellent performance
- Mature ecosystem
- Great tooling

### Why Prometheus + Grafana?

- Industry standard monitoring
- Time-series data optimized
- Powerful query language
- Beautiful dashboards
- Active community

## Future Enhancements

- GraphQL API support
- WebSocket support
- Advanced caching strategies
- Machine learning for anomaly detection
- Multi-region deployment
- Kubernetes operators
- Service mesh integration
