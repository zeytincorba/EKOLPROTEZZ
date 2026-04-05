#!/bin/bash
# Production verification script for Ekol Protez

echo "🔍 Ekol Protez - Production Verification"
echo "========================================"
echo ""

# Check Node.js
echo "✓ Node version:"
node --version
echo ""

# Check npm
echo "✓ npm version:"
npm --version
echo ""

# Check if dependencies are installed
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "  ✓ node_modules exists"
else
    echo "  ✗ node_modules missing - run: npm install"
    exit 1
fi
echo ""

# Check if .env exists
echo "✓ Checking environment configuration..."
if [ -f ".env" ]; then
    echo "  ✓ .env file exists"
    echo "  - GEMINI_API_KEY configured: $(grep -q GEMINI_API_KEY .env && echo '✓' || echo '✗')"
    echo "  - VITE_SUPABASE_URL configured: $(grep -q VITE_SUPABASE_URL .env && echo '✓' || echo '✗')"
    echo "  - VITE_SUPABASE_ANON_KEY configured: $(grep -q VITE_SUPABASE_ANON_KEY .env && echo '✓' || echo '✗')"
    echo "  - RESEND_API_KEY configured: $(grep -q RESEND_API_KEY .env && echo '✓' || echo '✗')"
    echo "  - NODE_ENV configured: $(grep -q NODE_ENV .env && echo '✓' || echo '✗')"
else
    echo "  ✗ .env file missing - copy from .env.example"
    exit 1
fi
echo ""

# Check dist folder
echo "✓ Checking production build..."
if [ -d "dist" ]; then
    echo "  ✓ Build output exists"
    echo "  - index.html: $([ -f dist/index.html ] && echo '✓' || echo '✗')"
    echo "  - CSS bundle: $([ -d dist/assets ] && echo '✓' || echo '✗')"
    du -sh dist/
else
    echo "  ✗ dist folder missing - run: npm run build"
    exit 1
fi
echo ""

# TypeScript check
echo "✓ TypeScript compilation check..."
npm run lint > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "  ✓ No TypeScript errors"
else
    echo "  ✗ TypeScript errors found - run: npm run lint"
    exit 1
fi
echo ""

echo "✅ All checks passed! Ready for deployment."
echo ""
echo "Next steps:"
echo "  1. npm run build       # Build production bundle"
echo "  2. npm start           # Start server locally (port 3000)"
echo "  3. Deploy to your host (Vercel, Railway, etc.)"
