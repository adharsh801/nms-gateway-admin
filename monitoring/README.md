# Monitoring Stack for NMS Gateway

This directory contains Prometheus, Grafana, and Alertmanager configuration for comprehensive monitoring of the NMS Gateway.

## Components

- **Prometheus**: Time-series database for metrics collection
- **Grafana**: Visualization and dashboarding platform
- **Alertmanager**: Alert routing and management
- **Exporters**: PostgreSQL, Node, and cAdvisor exporters for system metrics

## Quick Start

### 1. Start Monitoring Stack

\`\`\`bash
docker-compose -f docker-compose.yml -f monitoring/docker-compose.monitoring.yml up -d
\`\`\`

### 2. Access Dashboards

- **Grafana**: http://localhost:3001 (admin/admin)
- **Prometheus**: http://localhost:9090
- **Alertmanager**: http://localhost:9093

### 3. Configure Alerts

Edit \`alertmanager.yml\` to configure Slack/PagerDuty:

\`\`\`bash
export SLACK_WEBHOOK_URL="https://hooks.slack.com/services/..."
export PAGERDUTY_SERVICE_KEY="..."
\`\`\`

## Metrics Collected

### Backend API
- Request rate and latency
- Error rates by status code
- Request duration percentiles

### Database
- Connection pool usage
- Query performance
- Slow query count

### Kong Gateway
- Proxy request metrics
- Upstream health status
- Rate limit violations

### System
- CPU and memory usage
- Disk space availability
- Network I/O

## Dashboards

### NMS Gateway Overview
- Request rate (5m)
- Error rate gauge
- Latency percentiles (P50, P95, P99)
- Requests by status code

## Alerts

### Critical
- High error rate (>5%)
- Database connection pool exhausted
- Kong upstream unhealthy
- Low disk space (<10%)

### Warning
- High latency (P95 > 1s)
- Rate limit exceeded
- Slow queries detected
- High CPU/memory usage

## Customization

### Add Custom Dashboard

1. Create dashboard in Grafana UI
2. Export as JSON
3. Save to \`grafana-dashboards/\` directory
4. Restart Grafana

### Add Custom Metrics

1. Update \`prometheus.yml\` with new scrape config
2. Add alert rules to \`alert_rules.yml\`
3. Reload Prometheus configuration

### Configure Notifications

Edit \`alertmanager.yml\` to add:
- Email notifications
- Webhook integrations
- Custom routing rules

## Troubleshooting

### Prometheus not scraping metrics

\`\`\`bash
# Check targets
curl http://localhost:9090/api/v1/targets

# Check logs
docker logs prometheus
\`\`\`

### Grafana datasource not connecting

\`\`\`bash
# Verify Prometheus is running
curl http://prometheus:9090/-/healthy

# Check Grafana logs
docker logs grafana
\`\`\`

### Alerts not firing

\`\`\`bash
# Check alert rules
curl http://localhost:9090/api/v1/rules

# Verify Alertmanager
curl http://localhost:9093/api/v1/alerts
\`\`\`

## Production Considerations

1. **Data Retention**: Adjust \`--storage.tsdb.retention.time\` in prometheus.yml
2. **Storage**: Use persistent volumes for Prometheus and Grafana data
3. **High Availability**: Deploy multiple Prometheus instances with remote storage
4. **Backup**: Regular backups of Grafana dashboards and Prometheus data
5. **Security**: Enable authentication and HTTPS for Grafana and Prometheus

## References

- [Prometheus Documentation](https://prometheus.io/docs/)
- [Grafana Documentation](https://grafana.com/docs/)
- [Alertmanager Documentation](https://prometheus.io/docs/alerting/latest/alertmanager/)
