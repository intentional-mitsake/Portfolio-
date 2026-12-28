export type Book = {
  id: string;
  title: string;
  color: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repo: string;
  status?: "in-progress";
  message?: string[]; // email body
  // some empty books wont be for contact
  // users can write shiz down and be done
  // it will be persistent info on that book can be viewed by others
  // and user gets to choose to leave a name or smth
  stagnatTxt?: string[]; 
};

const GH = "https://github.com/intentional-mitsake";

// main projects
export const projects: Book[] = [
  {
    id: "charon",
    title: "Charon",
    color: "#ff6b6b",
    summary: "A reverse proxy and load balancer built from scratch in Go, starting at the raw TCP connection.",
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
    title: "AuthBackend",
    color: "#4d96ff",
    summary: "An authentication and authorisation service with session management and a small demo frontend.",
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
    title: "Dispatch Engine",
    color: "#9b5de5",
    summary: "A job queue written from scratch on PostgreSQL and Redis, using a simulated checkout flow.",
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
    title: "Lookfar",
    color: "#00b894",
    summary: "A community city map where verified residents share landmarks, festivals and routes.",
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
    title: "Moist Von Lipwig",
    color: "#f4a100",
    summary: "A Discworld-inspired time capsule post office: messages arrive eventually, at an unknown time.",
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
    title: "CHIP-8 Emulator",
    color: "#e84393",
    summary: "A CHIP-8 emulator built to learn computer architecture and low-level design.",
    highlights: [
      "Virtual machine for the CHIP-8 instruction set",
      "Graphics, input and game loop with Ebitengine",
    ],
    stack: ["Go", "Ebitengine"],
    repo: `${GH}/chip-8-emulator`,
  },
];

export const contactBooks = [
    {
    id: "contact-1",
    title: "Get-In-Touch",
    color: "#85e843",
    summary: "Write me a message and it will be delivered via Email.",
    },
]

export const stagnatBooks = [
    {
    id: "stagnant-1",
    title: "Pen Down",
    color: "#e8437a",
    summary: "Write whatever, others can see.",
    },
]

// other shiz with less detail
export const moreProjects = [
  { title: "NextMove Intention", summary: "Two-player game: guess the chess move your opponent chose.", repo: `${GH}/NextMove-Intention` },
  { title: "Database Backup CLI", summary: "PostgreSQL backup and restore from the command line.", repo: `${GH}/db_shit` },
  { title: "Rate Limiter", summary: "Reusable token bucket rate limiting package in Go.", repo: `${GH}/rate_limiter` },
  { title: "Pathfinding Simulation", summary: "A* and Dijkstra on generated terrain, built with Pygame.", repo: `${GH}/pathfinding-agent` },
  { title: "Moist Weather API", summary: "Node.js weather backend with city validation and tests.", repo: `${GH}/weatherAPI` },
];