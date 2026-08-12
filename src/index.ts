import {
  Server,
  StdioServerTransport,
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/server/index.js";
import {
  ListToolsResult,
  Tool,
  ToolResult,
  TextContent,
  ErrorContent,
} from "@modelcontextprotocol/sdk/types.js";

const server = new Server({
  name: "perplexity-mcp",
  version: "1.0.0",
});

// Define the tools available through this MCP server
const tools: Tool[] = [
  {
    name: "search",
    description:
      "Search for current information and news using Perplexity AI. Returns fresh, real-time results.",
    inputSchema: {
      type: "object" as const,
      properties: {
        query: {
          type: "string",
          description:
            "The search query to find current information about",
        },
        search_recency: {
          type: "string",
          enum: ["month", "week", "day"],
          description:
            "How recent the search results should be (day = last 24 hours, week = last 7 days, month = last 30 days)",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "follow_up",
    description:
      "Ask a follow-up question to get more details about a previous search result",
    inputSchema: {
      type: "object" as const,
      properties: {
        query: {
          type: "string",
          description: "The follow-up question",
        },
      },
      required: ["query"],
    },
  },
];

// List tools handler
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: tools,
  } as ListToolsResult;
});

// Tool execution handler
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "search") {
      const { query, search_recency = "week" } = args as {
        query: string;
        search_recency?: string;
      };
      const result = await performPerplexitySearch(query, search_recency);
      return {
        content: [
          {
            type: "text" as const,
            text: result,
          } as TextContent,
        ],
      } as ToolResult;
    } else if (name === "follow_up") {
      const { query } = args as { query: string };
      const result = await performFollowUp(query);
      return {
        content: [
          {
            type: "text" as const,
            text: result,
          } as TextContent,
        ],
      } as ToolResult;
    } else {
      return {
        content: [
          {
            type: "error" as const,
            error: `Unknown tool: ${name}`,
          } as ErrorContent,
        ],
      } as ToolResult;
    }
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    return {
      content: [
        {
          type: "error" as const,
          error: errorMessage,
        } as ErrorContent,
      ],
    } as ToolResult;
  }
});

async function performPerplexitySearch(
  query: string,
  recency: string
): Promise<string> {
  const apiKey = process.env.PERPLEXITY_API_KEY;
  if (!apiKey) {
    throw new Error(
      "PERPLEXITY_API_KEY environment variable is not set. Please set your Perplexity API key."
    );
  }

  try {
    const response = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "sonar",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful AI assistant that provides current, accurate information from web sources.",
          },
          {
            role: "user",
            content: query,
          },
        ],
        max_tokens: 2000,
        temperature: 0.7,
        search_recency: recency,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(
        `Perplexity API error: ${response.status} - ${JSON.stringify(error)}`
      );
    }

    const data = (await response.json()) as {
      choices: Array<{ message: { content: string } }>;
    };
    return data.choices[0]?.message?.content || "No response from Perplexity";
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to call Perplexity API");
  }
}

async function performFollowUp(query: string): Promise<string> {
  // For follow-up questions, use the regular sonar model without forcing web search
  const apiKey = process.env.PERPLEXITY_API_KEY;
  if (!apiKey) {
    throw new Error("PERPLEXITY_API_KEY environment variable is not set");
  }

  try {
    const response = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "sonar",
        messages: [
          {
            role: "user",
            content: query,
          },
        ],
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(
        `Perplexity API error: ${response.status} - ${JSON.stringify(error)}`
      );
    }

    const data = (await response.json()) as {
      choices: Array<{ message: { content: string } }>;
    };
    return data.choices[0]?.message?.content || "No response from Perplexity";
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to call Perplexity API");
  }
}

// Start the server
const transport = new StdioServerTransport();
server.connect(transport);
console.error("Perplexity MCP server started");
