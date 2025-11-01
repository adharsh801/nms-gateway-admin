#!/bin/bash

# Kong Setup Script for NMS Gateway
# This script configures Kong with the declarative configuration

set -e

KONG_ADMIN_URL="${KONG_ADMIN_URL:-http://localhost:8001}"
CONFIG_FILE="${CONFIG_FILE:-kong.yml}"

echo "Waiting for Kong to be ready..."
until curl -s "$KONG_ADMIN_URL/status" > /dev/null; do
  echo "Kong is unavailable - sleeping"
  sleep 2
done

echo "Kong is ready!"

# Load declarative configuration
echo "Loading Kong configuration from $CONFIG_FILE..."
curl -X POST "$KONG_ADMIN_URL/config" \
  -H "Content-Type: application/yaml" \
  -d @"$CONFIG_FILE"

echo "Kong configuration loaded successfully!"

# Verify configuration
echo "Verifying Kong services..."
curl -s "$KONG_ADMIN_URL/services" | jq '.data | length'

echo "Verifying Kong routes..."
curl -s "$KONG_ADMIN_URL/routes" | jq '.data | length'

echo "Setup complete!"
