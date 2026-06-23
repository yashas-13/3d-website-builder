#!/bin/bash
echo "🚀 3D Forge - AI Website Builder"
echo "================================"
echo ""

# Check .env
if ! grep -q "GEMINI_API_KEY" /3d-builder-saas/apps/web/.env 2>/dev/null; then
  echo "❌ GEMINI_API_KEY not found in .env"
  echo "   Please run: setup.sh first"
  exit 1
fi

# Kill any existing server
fuser -k 8080/tcp 2>/dev/null

cd /3d-builder-saas/apps/web

echo "📦 Starting server..."
npx next dev -p 8080 &
SERVER_PID=$!

# Wait for it to compile
for i in $(seq 1 30); do
  sleep 1
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8080/api/health 2>/dev/null)
  if [ "$code" = "200" ]; then
    echo ""
    echo "✅ Server is LIVE at http://localhost:8080"
    echo ""
    echo "📋 Demo Credentials:"
    echo "   Username: demo"
    echo "   Password: demo123456"
    echo ""
    echo "📄 Pages:"
    echo "   Home:      http://localhost:8080"
    echo "   Login:     http://localhost:8080/login"
    echo "   Pricing:   http://localhost:8080/pricing"
    echo "   Dashboard: http://localhost:8080/dashboard"
    echo "   Learning:  http://localhost:8080/learning"
    echo ""
    echo "🔌 API Endpoints:"
    echo "   Health:    http://localhost:8080/api/health"
    echo "   AI Gen:    POST http://localhost:8080/api/ai/generate"
    echo "   Projects:  GET/POST http://localhost:8080/api/projects"
    echo ""
    echo "⚡ Press Ctrl+C to stop"
    break
  fi
done

wait $SERVER_PID
