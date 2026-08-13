#!/bin/bash

# OmniRoute Setup Script for Claude Code
# This script helps configure OmniRoute plugin with your Claude Code installation

set -e

echo "🚀 OmniRoute Plugin Setup"
echo "=========================="
echo ""

# Check if running in Claude Code environment
if [ ! -d ".claude" ]; then
    echo "⚠️  .claude directory not found"
    echo "Please run this script from your Claude Code project root"
    exit 1
fi

# Create .claude/settings.json if it doesn't exist
SETTINGS_FILE=".claude/settings.json"
if [ ! -f "$SETTINGS_FILE" ]; then
    echo "Creating $SETTINGS_FILE..."
    mkdir -p .claude
    cat > "$SETTINGS_FILE" << 'EOF'
{
  "plugins": []
}
EOF
fi

echo "📋 OmniRoute Configuration"
echo ""
echo "Enter your OmniRoute settings:"
echo ""

# Prompt for API Key
read -sp "API Key (from Dashboard → Endpoints): " API_KEY
echo ""

# Prompt for Base URL (with default)
read -p "Base URL (default: http://localhost:20128/v1): " BASE_URL
BASE_URL=${BASE_URL:-"http://localhost:20128/v1"}

# Prompt for Model (with default)
read -p "Model (default: auto): " MODEL
MODEL=${MODEL:-"auto"}

echo ""
echo "🔧 Configuring OmniRoute..."
echo ""

# Create OmniRoute config
mkdir -p .claude/plugins/omniroute
cat > ".claude/plugins/omniroute/config.json" << EOF
{
  "baseUrl": "$BASE_URL",
  "apiKey": "$API_KEY",
  "model": "$MODEL"
}
EOF

echo "✅ Configuration saved to .claude/plugins/omniroute/config.json"
echo ""
echo "📝 Next steps:"
echo "1. Verify OmniRoute is running on $BASE_URL"
echo "2. Test your configuration with: claude test-omniroute"
echo "3. Start using OmniRoute in your Claude Code sessions"
echo ""
echo "🎉 OmniRoute is now ready to use!"
