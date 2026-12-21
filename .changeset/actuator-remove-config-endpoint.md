---
"@nodeboot/starter-actuator": minor
---

**Breaking:** `GET /actuator/config` is removed. It returned the whole resolved configuration tree, including secrets interpolated from environment variables, to anyone who could reach the actuator. Nothing replaces it. The endpoint is gone from every adapter (Express, Fastify, Koa, Hono, native HTTP), from the `/actuator` endpoint list, and from the docs; the adapters no longer resolve `ConfigService`.
