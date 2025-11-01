#!/bin/bash

# Start script for NMS Gateway

set -e

echo "Starting Secure NMS Gateway..."

# Check if .env file exists
if [ ! -f .env ]; then
  echo "Creating .env file from .env.example..."
  cp .env.example .env
fi

# Start all services
echo "Starting Docker Compose services..."
docker-compose up -d

# Wait for services to be healthy
echo "Waiting for services to be healthy..."
sleep 10

# Check service health
echo "Checking service health..."
docker-compose ps

echo ""
echo "Secure NMS Gateway is running!"
echo ""
echo "Access points:"
echo "  Frontend:        http://localhost:3000"
echo "  Backend API:     http://localhost:8080"
echo "  Kong Proxy:      http://localhost:8000"
echo "  Kong Admin:      http://localhost:8001"
echo "  Kong Dashboard:  http://localhost:8002"
echo "  Prometheus:      http://localhost:9090"
echo "  Grafana:         http://localhost:3001 (admin/admin)"
echo "  Alertmanager:    http://localhost:9093"
echo ""
echo "Demo credentials:"
echo "  Username: admin"
echo "  Password: demo"
echo ""
