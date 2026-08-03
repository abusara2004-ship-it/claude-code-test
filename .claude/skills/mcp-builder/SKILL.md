# MCP Builder Skill — Design & Integrate Custom APIs

Use this Skill to design and build Model Context Protocol (MCP) servers that safely integrate Claude with your backend APIs, databases, or internal tools.

**Do NOT build an MCP server unless you have a clear use case and data classification. See the decision framework first.**

---

## Decision Framework: When to Build an MCP

### ✅ Good candidates for MCP

- **Internal APIs** you want Claude to query (read user data, check deployment status, etc.)
- **Custom tools** (database inspector, log aggregator, deployment scripts)
- **Repetitive integrations** (if you find yourself asking Claude to fetch from the same API multiple times)

### ❌ Do NOT build an MCP for

- **Public APIs with existing libraries** (just use npm packages in your code)
- **One-off queries** (easier to inline in your prompt)
- **High-risk data** (PII, financial records, production secrets)
- **Real-time bidirectional syncing** (use webhooks + background jobs instead)

---

## Phase 1: Design & Approval

Before writing any code, document:

### 1. Use Case
```
What problem does this MCP solve?
Example: "My backend team needs Claude to inspect logs from our API 
         without logging into our monitoring tool."
```

### 2. Data Classification
```
What data will Claude access?
- Public? (documentation, public config)
- Internal? (deployment status, team names, non-sensitive logs)
- Sensitive? (user PII, financial data, secrets)

⚠️ If sensitive: STOP. Use read-only queries, mask/redact data, 
   consider whether Claude *needs* this access at all.
```

### 3. Scope: Read-Only or Write?
```
Read-only (safer):
  - Query API for information
  - Example: GET /api/status, GET /api/logs, GET /api/users

Write capability (riskier, needs extra controls):
  - Create/update/delete data
  - Example: POST /api/deployments, PATCH /api/config
  - Requires confirmation before Claude executes writes
```

### 4. Authentication
```
How will Claude authenticate?
- API key (simplest, but less granular)
- OAuth token (requires setup)
- Service account (if internal service)
- Mutual TLS (highest security)

Where stored?
- `.env.local` (never committed)
- Environment variable (CI/CD)
- Local keystore (Windows Credential Manager, macOS Keychain)
```

### 5. Minimum Viable API Surface
```
What are the TOP 3-5 queries Claude needs?
Example MCP for internal API:
  1. get_deployment_status(env: string)
  2. get_error_logs(service: string, hours: int)
  3. get_service_health_check(service: string)

Start with these. Expand later if needed.
```

### 6. Success Criteria
```
When is this MCP done?
- Claude can successfully query the API without manual steps
- Responses are useful (not too verbose, not too terse)
- Errors are clear (not "500 Internal Server Error")
- Rate limits respected (don't hammer the API)
- No unintended data exposure
```

---

## Phase 2: Prototype (Sandbox First)

Always prototype with **non-production data** first:

### Option A: Mock Server
```bash
# Use a mock API endpoint during development
export MCP_API_BASE=http://localhost:3001/mock-api
```

### Option B: Staging/Test Environment
```
Use your staging API with read-only test data
Never use production
```

### Option C: Test Fixtures
```typescript
// Mock responses in MCP during development
if (process.env.MCP_MODE === 'mock') {
  return { status: 'healthy', logs: [...] };
}
```

---

## Phase 3: Implementation (Minimal Node.js MCP Template)

### Install Dependencies
```bash
pnpm add @modelcontextprotocol/sdk dotenv axios
pnpm add -D typescript @types/node
```

### Minimal MCP Server (`src/mcp-server.ts`)

```typescript
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import {
  ListToolsRequestSchema,
  CallToolRequestSchema,
  TextContent,
} from '@modelcontextprotocol/sdk/types.js';
import * as dotenv from 'dotenv';
import axios from 'axios';

dotenv.config({ path: '.env.local' });

const API_BASE = process.env.API_BASE || 'http://localhost:3000/api';
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error('API_KEY env var not set');
}

const server = new Server({
  name: 'my-backend-mcp',
  version: '1.0.0',
});

// Define available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'get_deployment_status',
        description: 'Get deployment status for a specific environment',
        inputSchema: {
          type: 'object',
          properties: {
            env: {
              type: 'string',
              description: 'Environment: dev, staging, prod',
              enum: ['dev', 'staging', 'prod'],
            },
          },
          required: ['env'],
        },
      },
      {
        name: 'get_error_logs',
        description: 'Retrieve error logs from the last N hours',
        inputSchema: {
          type: 'object',
          properties: {
            service: {
              type: 'string',
              description: 'Service name (e.g., api, worker, scheduler)',
            },
            hours: {
              type: 'number',
              description: 'Number of hours to look back (max 24)',
            },
          },
          required: ['service', 'hours'],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request;

  try {
    if (name === 'get_deployment_status') {
      const { env } = args as { env: string };
      const response = await axios.get(
        `${API_BASE}/deployments/${env}/status`,
        {
          headers: { Authorization: `Bearer ${API_KEY}` },
          timeout: 5000,
        }
      );
      return {
        content: [{ type: 'text', text: JSON.stringify(response.data, null, 2) }],
      };
    }

    if (name === 'get_error_logs') {
      const { service, hours } = args as { service: string; hours: number };
      if (hours > 24) {
        return {
          content: [{ type: 'text', text: 'Error: max 24 hours allowed' }],
          isError: true,
        };
      }

      const response = await axios.get(`${API_BASE}/logs/errors`, {
        params: { service, hours },
        headers: { Authorization: `Bearer ${API_KEY}` },
        timeout: 5000,
      });

      return {
        content: [{ type: 'text', text: JSON.stringify(response.data, null, 2) }],
      };
    }

    return {
      content: [{ type: 'text', text: `Unknown tool: ${name}` }],
      isError: true,
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unknown error';
    return {
      content: [{ type: 'text', text: `Error: ${message}` }],
      isError: true,
    };
  }
});

// Start server
server.connect(process.stdin, process.stdout);
console.error('MCP server started');
```

### Configuration (`.env.local`)
```
API_BASE=http://localhost:3000/api
API_KEY=sk-test-abc123...
```

**Never commit `.env.local`**. Add to `.gitignore`:
```
.env.local
*.key
```

---

## Phase 4: Connect to Claude Desktop

Edit `~/.claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "my-backend-api": {
      "command": "node",
      "args": ["/path/to/src/mcp-server.js"],
      "env": {
        "API_KEY": "your-key-here",
        "API_BASE": "http://localhost:3000/api"
      }
    }
  }
}
```

Restart Claude Desktop. The MCP server will auto-connect.

---

## Phase 5: Security Checklist

- [ ] API key stored in `.env.local`, not in code
- [ ] `.env.local` in `.gitignore`
- [ ] API calls use timeouts (5s default)
- [ ] Sensitive response fields are masked (don't expose user IDs, internal emails in raw logs)
- [ ] Read-only queries only (no DELETE, no PATCH unless explicitly approved)
- [ ] Rate limiting considered (don't let Claude hammer your API)
- [ ] Error messages don't leak system details
- [ ] Only production/staging used, never development/test databases with real data

---

## Phase 6: Testing

### Manual Test
```bash
# Start MCP server
node src/mcp-server.js

# In Claude Desktop, try:
# "Use the get_deployment_status tool to check prod status"
```

### Verify Responses
- ✅ Tool returns useful data (not "500 Internal Server Error")
- ✅ Errors are clear and actionable
- ✅ No unintended data exposure
- ✅ Latency acceptable (< 5s)

---

## Common Patterns

### Pattern 1: Read-Only Query (Safest)
```typescript
// Query logs, status, config — no mutations
const response = await axios.get(`${API_BASE}/status`);
```

### Pattern 2: Write with Confirmation
```typescript
// If write capability is needed, require human approval
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.name === 'trigger_deployment') {
    // Return a preview; Claude must explicitly confirm
    return {
      content: [
        {
          type: 'text',
          text: 'Ready to deploy to prod. Confirm? (This will restart services)',
        },
      ],
    };
  }
});
```

### Pattern 3: Mask Sensitive Fields
```typescript
const maskSensitive = (obj: any) => {
  const masked = JSON.parse(JSON.stringify(obj));
  if (masked.user_email) masked.user_email = '***@***.com';
  if (masked.api_key) masked.api_key = 'sk-***';
  return masked;
};
```

---

## Troubleshooting

**MCP not appearing in Claude Desktop**
- Check Claude Desktop logs: `~/Library/Logs/Claude/` (Mac) or `%APPDATA%\Claude\logs\` (Windows)
- Verify config path: `~/.claude/claude_desktop_config.json`
- Restart Claude Desktop after config changes

**"Connection refused" errors**
- Is your backend server running?
- Check `API_BASE` env var points to correct URL
- Test with curl: `curl -H "Authorization: Bearer $API_KEY" http://localhost:3000/api/status`

**API key not being read**
- Verify `.env.local` exists in the directory where you run the MCP server
- `dotenv` only reads `.env.local` if the file exists; it does NOT fail silently
- Check: `echo $API_KEY` in the shell where you start the MCP

---

## When You're Ready to Build

1. Pick a **real use case** from your workflow
2. Document it using the template above (use case, data classification, scope, success criteria)
3. **Get approval** before writing code
4. Build a **minimal prototype** with mock data first
5. Test with **staging/non-production data only**
6. Review the **security checklist** before connecting to Claude Desktop
7. Start **read-only** and add write capability only if absolutely needed

---

## References

- [MCP Documentation](https://modelcontextprotocol.io/)
- [MCP SDK for Node.js](https://github.com/modelcontextprotocol/typescript-sdk)
- [Claude Desktop Config Guide](https://claude.ai/help/claude-desktop)
