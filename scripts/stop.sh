#!/bin/bash

# Stop script for NMS Gateway

echo "Stopping Secure NMS Gateway..."
docker-compose down

echo "All services stopped."
