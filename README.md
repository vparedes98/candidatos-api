# candidatos-api

API de candidatos y vacantes. Express + Mongo Atlas + JWT.

## correr

```
cp .env.example .env
docker compose up --build
```

corre en `http://localhost:8080`

## endpoints

base: `/api/v1`

- `POST /auth/register`
- `POST /auth/login`
- `GET|POST|PUT|DELETE /candidates`
- `GET|POST|PUT|DELETE /jobs`

candidates y jobs piden `Authorization: Bearer <token>`.

## deploy

fly.io: https://candidatos-api-vp.fly.dev
