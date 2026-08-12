# OmniRoute Quick Start Guide

OmniRoute connects Claude Code to 200+ free AI providers. When your usage limit runs out on one provider, it automatically switches to the next best model so your session never stops.

## Installation

### 1. Get Your API Credentials

1. Navigate to your OmniRoute Dashboard
2. Go to **Endpoints** section
3. Copy your API Key

### 2. Configure Claude Code

Add the following configuration to your Claude Code settings:

```json
{
  "omniroute": {
    "baseUrl": "http://localhost:20128/v1",
    "apiKey": "[paste your API key here]",
    "model": "auto"
  }
}
```

### Configuration Details

| Setting | Value | Description |
|---------|-------|-------------|
| **baseUrl** | `http://localhost:20128/v1` | OmniRoute API endpoint |
| **apiKey** | Your Dashboard Key | Authentication token from OmniRoute Dashboard → Endpoints |
| **model** | `auto` | Automatically selects the best available model based on usage limits |

## Usage

Once configured, Claude Code will automatically:
- Route requests through OmniRoute
- Track usage across all connected providers
- Switch to alternative providers when limits are reached
- Ensure uninterrupted service throughout your session

## Troubleshooting

### Connection Issues
- Ensure OmniRoute service is running on `localhost:20128`
- Verify your API key is correct in the Dashboard
- Check firewall settings allow local connections

### API Key Not Working
1. Go to OmniRoute Dashboard → Endpoints
2. Regenerate your API key if needed
3. Update your Claude Code configuration

### Model Not Switching
- Verify you're using `"model": "auto"` in settings
- Check OmniRoute Dashboard for provider status
- Ensure at least 2 providers are enabled in your account

## Need Help?

- Check OmniRoute Dashboard for logs and debugging
- Review provider-specific documentation
- Contact OmniRoute support for API issues
