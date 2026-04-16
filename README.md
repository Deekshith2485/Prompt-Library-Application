# AI Prompt Library Application

A beginner-friendly full-stack application to store and manage AI image prompts.

## Tech Stack

- Frontend: Angular (v14+ compatible setup)
- Backend: Django (JSON API with standard views, no DRF)
- Database: PostgreSQL
- Cache/Counter: Redis
- Containers: Docker + Docker Compose

## Features

- List all prompts
- Add a prompt with validation
- View one prompt detail
- Increment and return `view_count` from Redis on detail view

## API Endpoints

- `GET /prompts/` - list all prompts
- `POST /prompts/` - create prompt
- `GET /prompts/<id>/` - get single prompt and increment Redis view count

## Prompt Data Model

- `id`
- `title`
- `content`
- `complexity` (1 to 10)
- `created_at`

## Validation Rules

- Title minimum 3 characters
- Content minimum 20 characters
- Complexity between 1 and 10

## Run with Docker

1. Make sure Docker Desktop is installed and running.
2. In project root run:

```bash
docker-compose up --build
```

3. Open:
   - Frontend: `http://localhost:4200`
   - Backend: `http://localhost:8000/prompts/`

## Project Structure

```text
backend/
  config/
  prompts/
frontend/
  src/app/components/
  src/app/services/
docker-compose.yml
.env
README.md
```

## Notes and Trade-Offs

- To keep setup simple, frontend calls backend at `http://localhost:8000`.
- Backend runs migrations automatically during container startup.
- Redis is used as source of truth for prompt view counters.

