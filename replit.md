# Chainsaw Man Episode Archive

## Overview
A full-stack web application serving as an episode archive for the Chainsaw Man anime series. Built with Express backend, React frontend (via Vite), and PostgreSQL database with Drizzle ORM.

## Project Architecture
- **Frontend**: React 18, Wouter routing, TanStack Query, Tailwind CSS, Radix UI components
- **Backend**: Express 5 serving both API and Vite dev server on port 5000
- **Database**: PostgreSQL with Drizzle ORM
- **Build**: Vite for client, esbuild for server bundling

## Directory Structure
- `client/` - React frontend (index.html, src/)
- `server/` - Express backend (index.ts, routes.ts, storage.ts, db.ts, vite.ts, static.ts)
- `shared/` - Shared types and schemas (schema.ts, routes.ts)
- `script/` - Build scripts (build.ts)

## Key Commands
- `npm run dev` - Start development server (port 5000)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:push` - Push database schema changes

## Database
- PostgreSQL via Drizzle ORM
- Tables: episodes, demons
- Schema defined in `shared/schema.ts`
- Database seeds on first startup via `server/routes.ts`

## Recent Changes
- 2026-02-23: Initial import and Replit environment setup
- 2026-02-23: Redesign Home page with new Movie player and Follow-up page for manga and community access
