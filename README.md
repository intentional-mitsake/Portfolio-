# Portfolio

A portfolio you play. You are White in Morphy's "Opera Game" (Paris, 1858). Capture a labelled piece to open a project. Deliver mate to get in touch.

> Status: planning. This README describes the intended design.

## Features

- Mid-game start, with scripted captures that open projects
- Project name shown above each target piece
- Empty squares reveal facts about skills, tools and education
- Save the game as a PNG and drop it back to restore it
- Plain "All projects" list for visitors who don't play chess
- Keyboard and mobile friendly

## Stack

| Part | Choice |
|---|---|
| App and API | Next.js (App Router), React, TypeScript |
| 3D | Three.js with React Three Fiber and drei |
| Chess rules | chess.js |
| Database (later) | PostgreSQL for analytics, contact messages, leaderboard |
| Models | GLB files, made or edited in Blender |

## Planned structure

```
src/
  app/          page.tsx, projects/page.tsx, api/contact/route.ts
  components/
    scene/      Scene, Board, Pieces, Robot, Monitor, CameraRig
    ui/         ProjectDetails, ContactCard
  game/         script.ts (PGN), engine.ts
  data/         projects.ts, squareFacts.ts
  storage/      png.ts
public/models/  robot.glb, pieces.glb
```

The 3D scene runs only in the browser. Load it from a client component with `next/dynamic` and `ssr: false`.

## The game

Morphy's "Opera Game" (Paris, 1858):

```
1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6
7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7
12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7
16. Qb8+ Nxb8 17. Rd8# 1-0
```

Play starts after `3... Bg4`:

```
rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w KQkq - 1 4
```

The visitor makes the six project captures and the final mate. All other moves play automatically.

| Move | Opens |
|---|---|
| 4. dxe5 | Project 1 |
| 5. Qxf3 | Project 2 |
| 10. Nxb5 | Project 3 |
| 11. Bxb5+ | Project 4 |
| 13. Rxd7 | Project 5 |
| 15. Bxd7+ | Project 6 |
| 17. Rd8# | Contact and résumé |
