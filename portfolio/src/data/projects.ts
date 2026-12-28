import { ProjectBook } from "./types";

const GH = "https://github.com/intentional-mitsake";

// Main projects
export const projects: ProjectBook[] = [
  {
    id: "charon",
    type: "project",
    title: "Charon",
    color: "#ff6b6b",
    summary:
      "A reverse proxy and load balancer built from scratch in Go, starting at the raw TCP connection.",
    highlights: [
      "Least-connections routing with per-upstream connection pooling",
      "Active and passive health checks with backoff and jitter",
      "Per-IP rate limiting and a circuit breaker for each upstream",
    ],
    stack: ["Go", "TCP", "HTTP/1.1", "Docker"],
    repo: `${GH}/Charon`,
  },
  {
    id: "auth-backend",
    type: "project",
    title: "AuthBackend",
    color: "#4d96ff",
    summary:
      "An authentication and authorisation service with session management and a small demo frontend.",
    highlights: [
      "Refresh token rotation with reuse detection",
      "Role-based access control and per-device session revocation",
      "Redis sliding-window rate limiting and audit logs",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "JWT"],
    repo: `${GH}/authBackend`,
  },
  {
    id: "dispatch-engine",
    type: "project",
    title: "Dispatch Engine",
    color: "#9b5de5",
    summary:
      "A job queue written from scratch on PostgreSQL and Redis, using a simulated checkout flow.",
    highlights: [
      "Atomic job claiming to prevent double processing",
      "Retries with backoff, dead-lettering and crash recovery",
      "Idempotency at both the API and the job handler",
    ],
    stack: ["PHP", "Laravel", "PostgreSQL", "Redis"],
    repo: `${GH}/dispatch-engine`,
  },
  {
    id: "lookfar",
    type: "project",
    title: "Lookfar",
    color: "#00b894",
    summary:
      "A community city map where verified residents share landmarks, festivals and routes.",
    highlights: [
      "Location queries with PostGIS",
      "Resident verification and moderation",
      "Live festival updates over WebSocket",
    ],
    stack: ["Go", "PostgreSQL", "PostGIS", "Redis", "WebSocket", "Docker"],
    repo: `${GH}/Lookfar`,
    status: "in-progress",
  },
  {
    id: "moist-von-lipwig",
    type: "project",
    title: "Moist Von Lipwig",
    color: "#f4a100",
    summary:
      "A Discworld-inspired time capsule post office: messages arrive eventually, at an unknown time.",
    highlights: [
      "Delayed delivery to others or your future self",
      "Access keys stored as bcrypt hashes",
      "Multiple recipients stored with PostgreSQL JSONB",
    ],
    stack: ["Go", "PostgreSQL"],
    repo: `${GH}/moist-von-lipwig`,
  },
  {
    id: "chip-8",
    type: "project",
    title: "CHIP-8 Emulator",
    color: "#e84393",
    summary:
      "A CHIP-8 emulator built to learn computer architecture and low-level design.",
    highlights: [
      "Virtual machine for the CHIP-8 instruction set",
      "Graphics, input and game loop with Ebitengine",
    ],
    stack: ["Go", "Ebitengine"],
    repo: `${GH}/chip-8-emulator`,
  },
  {
    id: "db-backup-cli",
    type: "project",
    title: "Database Backup CLI",
    color: "#6b8eae",
    summary: "PostgreSQL backup and restore from the command line.",
    highlights: [
      "Wraps pg_dump and pg_restore for database backups and restoration",
      "Automatically creates databases when they don't exist",
      "YAML configuration and CLI flags",
      "Structured logging and error handling",
    ],
    stack: ["Go", "PostgreSQL", "YAML"],
    repo: `${GH}/db_shit`,
  },
  {
    id: "rate-limiter",
    type: "project",
    title: "Rate Limiter",
    color: "#d18b59",
    summary: "Reusable token bucket rate limiting package in Go.",
    highlights: [
      "Token Bucket algorithm implementation",
      "Designed as a reusable package across projects",
    ],
    stack: ["Go"],
    repo: `${GH}/rate_limiter`,
  },
  {
    id: "pathfinding-simulation",
    type: "project",
    title: "Pathfinding Simulation",
    color: "#849b61",
    summary: "A* and Dijkstra on generated terrain, built with Pygame.",
    highlights: [
      "A* and Dijkstra pathfinding algorithms",
      "Procedural terrain generation using Perlin noise",
      "Weighted terrain and obstacle avoidance",
      "Eight-directional movement",
      "Interactive terrain editing and real-time visualization",
    ],
    stack: ["Python", "Pygame", "Perlin Noise"],
    repo: `${GH}/pathfinding-agent`,
  },
  {
    id: "moist-weather-api",
    type: "project",
    title: "Moist Weather API",
    color: "#7c83b8",
    summary: "Node.js weather backend with city validation and tests.",
    highlights: [
      "City validation using the GeoNames API",
      "Configurable request rate limiting",
      "Real-time weather data fetching",
      "Input validation and environment-based API key management",
    ],
    stack: ["Node.js", "Express", "WeatherAPI", "GeoNames", "Jest", "Supertest"],
    repo: `${GH}/weatherAPI`,
  },
];

