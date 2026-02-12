# Aurora Music API (MVP)

Base URL: `/api`

## Auth APIs
- `POST /auth/register` - Register user
- `POST /auth/login` - Login user
- `POST /auth/google` - Google login (MVP mock)
- `POST /auth/forgot-password` - Forgot password flow (MVP mock)

## Music APIs
- `GET /music/trending` - Trending songs
- `GET /music/new-releases` - New release songs
- `GET /music/search?q=` - Search songs
- `GET /music/for-you?mood=` - Personalized recommendations (auth)
- `GET /music/:id/similar` - Similar song finder
- `POST /music/:id/play` - Track play history (auth)
- `POST /music/ai-playlist` - AI playlist generator (auth)

## Playlist APIs
- `GET /playlists` - Public playlists
- `POST /playlists` - Create playlist (auth)
- `POST /playlists/:id/share` - Share playlist
- `PATCH /playlists/:id/reorder` - Drag reorder equivalent
- `POST /playlists/:id/collaborators` - Add collaborators

## Social APIs
- `POST /social/follow/:userId` - Follow user
- `POST /social/like/:songId` - Like track
- `POST /social/comment/:songId` - Comment track
- `GET /social/profile/:userId` - User profile
- `GET /social/feed` - Activity feed (auth)

## Realtime APIs
- `GET /realtime/rooms` - Live listening rooms
- `POST /realtime/rooms` - Host room (auth)
- `POST /realtime/rooms/:id/join` - Join room (auth)

Socket events:
- Client: `room:join`, `room:message`, `room:reaction`
- Server: `room:user-joined`, `room:message`, `room:reaction`

## Admin APIs
- `GET /admin/users` - User management
- `PATCH /admin/users/:id/role` - Role update
- `PATCH /admin/songs/:id/moderate` - Song moderation
- `GET /admin/reports` - Report system placeholder
- `GET /admin/banners` - Banner management placeholder
