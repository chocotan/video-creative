# Video Creative

A monorepo for video creative applications built with Turborepo.

## Tech Stack

- **Frontend**: Web application
- **API**: Local API with SQLite and ffmpeg
- **Package Manager**: npm 10.9.0
- **Monorepo Tool**: Turborepo

## Getting Started

```bash
# Install dependencies
npm install

# Start development
npm run dev:local-api   # Start local API (SQLite + ffmpeg) on port 8792
npm run dev:web-local    # Start web app on port 4184
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start all apps in development mode |
| `npm run build` | Build all apps |
| `npm run check` | Type check all apps |
| `npm run lint` | Lint all apps |
| `npm run check:local-api` | Type check local API |
| `npm run dev:stack:hint` | Print standard startup instructions |

## Project Structure

```
apps/
  web/          # Web frontend application
  local-api/    # Local API with SQLite + ffmpeg
packages/       # Shared packages
proto/         # Protocol buffer definitions
migrations/    # Database migrations
openspec/      # OpenAPI specifications
```

## Documentation

- [本地开发指南](./LOCAL_DEV.md) - Local development setup
