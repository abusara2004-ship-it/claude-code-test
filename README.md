# claude-code-test
Test repository for Claude Code setup

## MarkItDown MCP Server

This repo is configured (see `.mcp.json`) to run the [markitdown-mcp](https://github.com/microsoft/markitdown/tree/main/packages/markitdown-mcp) server, which converts documents (HTTP/HTTPS/file/data URIs) to Markdown via a single `convert_to_markdown(uri)` tool.

Install it before use:

```
pip install markitdown-mcp
```

By default it runs over STDIO. It can also run in HTTP/SSE mode:

```
markitdown-mcp --http --host 127.0.0.1 --port 3001
```

Or via Docker:

```
docker build -t markitdown-mcp:latest https://github.com/microsoft/markitdown.git#main:packages/markitdown-mcp
docker run -it --rm markitdown-mcp:latest
```

**Security note:** the server is meant for local use with trusted agents only — it binds to localhost by default and has no authentication.
