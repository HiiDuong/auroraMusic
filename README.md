# Aurora Music

Aurora Music là nền tảng nghe nhạc modern startup-level theo phong cách Spotify + SoundCloud + TikTok Music.

## Tech Stack
- Web: React + TypeScript + Vite + Tailwind CSS + Framer Motion + Zustand
- Mobile: React Native (Expo)
- API: Node.js + Express + MongoDB (Mongoose) + Redis + JWT + Socket.IO
- Storage: Cloudinary (audio + cover)
- Deploy: Docker + Nginx + VPS

## Monorepo Structure
- `apps/api`: REST API + Socket.IO + Mongoose schemas + seed
- `apps/web`: web app dark mode glassmorphism
- `apps/mobile`: mobile app with bottom tabs + gesture + haptic
- `packages/shared`: shared DTO types
- `docs/API.md`: API documentation
- `docs/WIREFRAME-ASCII.md`: ASCII wireframe

## Core Features (MVP implemented)
- Auth: register/login/google mock/forgot password mock
- Home: trending/new release/search/for-you recommendations
- Player: mini player + play/pause + queue store base
- Playlist: create/share/reorder/collaborative
- Social: follow/like/comment/feed/profile
- Live: room list/create/join + realtime chat/reactions via Socket.IO
- Admin: users/song moderation/report/banner placeholders
- AI: recommendation + mood text detector + similar song + ai playlist generator

## Database Schemas
Các schema đã có trong `apps/api/src/models`:
- `User`, `Song`, `Playlist`, `History`, `Like`, `Comment`, `Room`, `Message`

## Environment Variables
### Root
Copy `.env.example` to `.env`

### API
Copy `apps/api/.env.example` to `apps/api/.env`

### Web
Copy `apps/web/.env.example` to `apps/web/.env`

### Mobile
Copy `apps/mobile/.env.example` to `apps/mobile/.env`

## Run Local (without Docker)
```bash
npm install
npm run dev:api
npm run dev:web
npm run dev:mobile
```

## Seed Sample Data
```bash
npm run seed
```
Seed user accounts:
- admin@aurora.dev / Admin123!
- creator@aurora.dev / Creator123!
- listener@aurora.dev / Listener123!

## Run with Docker
```bash
docker compose up --build
```
Services:
- Web: http://localhost
- API: http://localhost:5000
- MongoDB: localhost:27017
- Redis: localhost:6379

## Deployment Guide (VPS)
1. Install Docker + Docker Compose trên VPS.
2. Clone repo và cấu hình file `.env`.
3. Build và chạy: `docker compose up -d --build`.
4. Cấu hình DNS trỏ về VPS IP.
5. (Khuyến nghị) đặt reverse proxy HTTPS bằng Nginx + certbot.

## Notes MVP Roadmap
- Offline mode/cache/lazy loading/infinite scroll/skeleton đã có nền tảng.
- Equalizer/crossfade/lyrics realtime nâng cấp ở iteration tiếp theo.
- Creator analytics + revenue stats hiện là stub endpoint.
