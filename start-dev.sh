#!/bin/bash

echo "🚀 Starting Artisan Marketplace Development Environment"
echo "=================================================="

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

echo "✅ Docker is running"

# Build and start all services
echo "🔨 Building and starting services..."
docker-compose up --build

echo "🎉 Development environment started!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🌐 API Gateway: http://localhost:5000"
echo "👤 User Service: http://localhost:5001"
echo "📦 Product Service: http://localhost:5002"
echo "🛒 Order Service: http://localhost:5003"
echo ""
echo "Press Ctrl+C to stop all services"