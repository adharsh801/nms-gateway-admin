#!/bin/bash

# View logs for a specific service

SERVICE=${1:-nms-backend}

echo "Showing logs for $SERVICE..."
docker-compose logs -f $SERVICE
