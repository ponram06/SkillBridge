#!/bin/bash
# SkillBridge API Key Setup Script

echo "🚀 Setting up SkillBridge AI with your API key..."

# Create .env.local file
cat > .env.local << 'EOF'
# SkillBridge Environment Variables
# IMPORTANT: This file is gitignored and contains your real API keys

# OpenRouter API Key (provides access to multiple AI models)
VITE_OPENROUTER_API_KEY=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

# App Configuration
VITE_APP_NAME=SkillBridge
VITE_APP_VERSION=0.0.1
VITE_USE_REAL_AI=true
EOF

echo "✅ API key configured in .env.local"
echo "🔄 Please restart your development server (npm run dev)"
echo ""
echo "📝 Note: OpenRouter provides access to GPT-4, Claude, and other models"
echo "🔗 Dashboard: https://openrouter.ai/dashboard"
