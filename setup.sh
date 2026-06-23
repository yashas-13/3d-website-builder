#!/bin/bash

# Install dependencies if needed
if [ ! -d "/3d-builder-saas/node_modules" ]; then
  echo "📦 Installing dependencies..."
  cd /3d-builder-saas && npm install -g pnpm 2>/dev/null
  cd /3d-builder-saas && pnpm install
fi

# Generate Prisma client
cd /3d-builder-saas/apps/web && npx prisma generate 2>/dev/null

# Create .env if it doesn't exist
if [ ! -f "/3d-builder-saas/apps/web/.env" ]; then
  cat > /3d-builder-saas/apps/web/.env << 'ENVEOF'
MONGODB_URI=
MONGODB_DB=forge3d
NEXTAUTH_URL="http://localhost:8080"
NEXTAUTH_SECRET="forge3d-jwt-secret-change-in-production"
GEMINI_API_KEY=AIzaSyBqFWH2i3s78J6OAM88-g5lDN_LO2ftZpk
GEMINI_MODEL=gemini-2.5-flash
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=""
STRIPE_PRO_PRICE_ID=""
STRIPE_BUSINESS_PRICE_ID=""
OPENAI_API_KEY=""
ENVEOF
  echo "✅ .env file created"
fi

echo ""
echo "✅ Setup complete! Run ./start.sh to launch the app"
