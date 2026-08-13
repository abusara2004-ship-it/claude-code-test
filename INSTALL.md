# OmniRoute Plugin Installation Guide

This guide walks you through installing and configuring the OmniRoute plugin for Claude Code.

## Prerequisites

- Claude Code installed (CLI, desktop, or web version)
- OmniRoute account with API credentials
- Node.js 14+ (optional, for advanced setup)

## Quick Installation

### Step 1: Get Your API Credentials

1. Log in to [OmniRoute Dashboard](https://dashboard.omniroute.ai)
2. Navigate to **Endpoints** section
3. Copy your **API Key**

### Step 2: Run Setup Script

```bash
# Clone or navigate to the omniroute-plugin repository
cd /path/to/your/claude-project

# Run the setup script
bash scripts/setup-omniroute.sh
```

The script will prompt you for:
- **API Key**: Your OmniRoute authentication key
- **Base URL**: OmniRoute API endpoint (default: `http://localhost:20128/v1`)
- **Model**: Model selection strategy (default: `auto`)

### Step 3: Verify Configuration

```bash
# Test the OmniRoute connection
claude test-omniroute
```

You should see a success message confirming the connection.

## Manual Installation

If you prefer to configure manually:

1. Create the config directory:
   ```bash
   mkdir -p .claude/plugins/omniroute
   ```

2. Create `config.json`:
   ```json
   {
     "baseUrl": "http://localhost:20128/v1",
     "apiKey": "your-api-key-here",
     "model": "auto"
   }
   ```

3. Update your Claude Code settings to load the plugin.

## Configuration Reference

### Environment Variables

You can also set configuration via environment variables:

```bash
export OMNIROUTE_API_KEY="your-api-key"
export OMNIROUTE_BASE_URL="http://localhost:20128/v1"
export OMNIROUTE_MODEL="auto"
```

### Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `baseUrl` | string | `http://localhost:20128/v1` | OmniRoute API endpoint |
| `apiKey` | string | required | API key from Dashboard |
| `model` | string | `auto` | Model to use (auto/gpt-4/claude-3-opus/gemini-pro) |
| `timeout` | number | 30000 | Request timeout in milliseconds |
| `retries` | number | 3 | Number of retries on failure |

## Troubleshooting

### "Connection refused" Error

**Problem**: Cannot connect to OmniRoute at `localhost:20128`

**Solutions**:
- Ensure OmniRoute service is running
- Check firewall settings allow local connections
- Verify the base URL matches your OmniRoute setup

### "Invalid API Key" Error

**Problem**: Authentication fails with provided API key

**Solutions**:
1. Go to OmniRoute Dashboard → Endpoints
2. Verify you copied the entire API key
3. Regenerate key if needed
4. Update your configuration file

### "No providers available" Error

**Problem**: OmniRoute cannot find any available providers

**Solutions**:
- Check OmniRoute Dashboard for provider status
- Ensure at least 2 providers are enabled in your account
- Verify your subscription includes provider access

## Usage

Once installed and configured, OmniRoute will:

1. **Route all Claude Code API calls** through OmniRoute's multi-provider infrastructure
2. **Track usage** across all connected providers
3. **Automatically switch providers** when usage limits are reached
4. **Maintain session continuity** throughout your work

### Example

```bash
# Claude Code will automatically use OmniRoute
claude code --file my-project/

# Or in your IDE with Claude Code extension
# Just start coding - OmniRoute handles provider routing automatically
```

## Uninstalling

To remove OmniRoute:

```bash
# Remove configuration
rm -rf .claude/plugins/omniroute

# Remove from settings if manually added
# Edit .claude/settings.json and remove omniroute entries
```

## Support

- 📖 [OmniRoute Documentation](https://docs.omniroute.ai)
- 🆘 [Support Portal](https://support.omniroute.ai)
- 💬 [Community Discord](https://discord.gg/omniroute)

## License

OmniRoute Plugin for Claude Code is licensed under the MIT License.
