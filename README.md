# Perplexity MCP Server

A Model Context Protocol (MCP) server that integrates Perplexity AI with Claude to provide fresh, real-time information and web search capabilities.

## Features

- **Web Search**: Search the internet for current information using Perplexity AI
- **Real-time Results**: Get up-to-date information from web sources
- **Follow-up Questions**: Ask follow-up questions to dig deeper into topics
- **Configurable Recency**: Control how recent the search results should be (day, week, month)

## Setup

### Prerequisites

- Node.js 18+
- A Perplexity API key (get one at [Perplexity.ai](https://www.perplexity.ai/))

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your environment:
   ```bash
   cp .env.example .env
   ```

4. Add your Perplexity API key to `.env`:
   ```
   PERPLEXITY_API_KEY=your_api_key_here
   ```

5. Build the server:
   ```bash
   npm run build
   ```

## Usage with Claude

### Using with Claude CLI

Add this to your `~/.claude/claude.json` or project `.claude/settings.json`:

```json
{
  "mcpServers": {
    "perplexity": {
      "command": "node",
      "args": ["/path/to/claude-code-test/dist/index.js"],
      "env": {
        "PERPLEXITY_API_KEY": "your_api_key_here"
      }
    }
  }
}
```

### Using with Claude.ai

1. The MCP server can be integrated with Claude.ai through the settings
2. Configure the MCP server connection with your Perplexity API key
3. Claude will automatically have access to the search and follow-up tools

## Available Tools

### search
Search for current information and recent news.

**Parameters:**
- `query` (required): The search query
- `search_recency` (optional): How recent results should be
  - `day`: Last 24 hours
  - `week`: Last 7 days (default)
  - `month`: Last 30 days

**Example:**
```
"What are the latest developments in AI?"
"What's happening in tech news today?"
```

### follow_up
Ask follow-up questions to get more details.

**Parameters:**
- `query` (required): The follow-up question

**Example:**
```
"Tell me more about the specific companies mentioned"
```

## Development

### Building
```bash
npm run build
```

### Running in Development
```bash
npm run dev
```

### Starting the Server
```bash
npm start
```

## API Reference

The server uses the Perplexity API with the following models:
- `sonar`: High-performance model with web search capabilities

### Environment Variables
- `PERPLEXITY_API_KEY`: Your Perplexity API key (required)

## Getting a Perplexity API Key

1. Visit [Perplexity.ai](https://www.perplexity.ai/)
2. Sign up or log in
3. Navigate to your API settings or developer dashboard
4. Generate a new API key
5. Keep it secure and add it to your `.env` file

## Troubleshooting

### "PERPLEXITY_API_KEY environment variable is not set"
Make sure your `.env` file has the API key set correctly, and that it's being loaded by your MCP client.

### API Rate Limits
The Perplexity API has rate limits. If you hit limits, wait a moment before making more requests.

### Connection Issues
Ensure you have internet connectivity and that the Perplexity API endpoints are accessible.

## Architecture

The MCP server:
1. Exposes Claude-compatible tools for search and follow-up questions
2. Communicates with the Perplexity API for real-time web search
3. Handles authentication through environment variables
4. Provides streaming capabilities for real-time responses

## License

MIT
