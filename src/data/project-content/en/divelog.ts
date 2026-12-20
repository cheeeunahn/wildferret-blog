export const divelogContentEn = `
## Summary

- An anime diary that makes keeping a watch log feel like a game. Each title you log takes the submarine a little further down into the sea.
- A personal project for people who watch a lot of anime. I built the code with Claude Code and the art with Codex.
- About three weeks from prototype to the current version (11/25–12/13). I shared it with a few close friends first, and they are giving me feedback.

---

## 1. Background

Watcha Pedia lets you log what you've watched, but it covers movies in general. I wanted a place just for anime, with everything I'd watched in one collection. Seeing how much I'd watched would make me feel proud.

## 2. Problem

MyAnimeList and AniList let you log anime. They focus on English, have crowded screens and don't recognize Korean titles well. A notes app has no structure for organizing a watch log. Neither option makes logging fun, so people give up quickly.

## 3. Target users

People who watch a lot of anime. They need to find a title by its Korean name and log it in a few seconds.

## 4. Core idea: the more you watch, the deeper you go

I chose diving to reflect how you learn more about anime as you watch more. Each title you log takes the submarine 50m down. It starts at the surface and passes the twilight zone (4 titles), the deep sea (20), the abyss (80) and the hadal zone (120), down to a maximum of 11,000m. I wanted entering a record to feel like progress in a game.

![DiveLog's sea screen at 12 titles, 600m deep](/assets/images/deepdivelog-sea-600m.webp "12 titles logged, 600m deep (twilight zone)")
![DiveLog's sea screen at 90 titles, 4,500m deep](/assets/images/deepdivelog-sea-4500m.webp "90 titles logged, 4,500m deep (abyssal zone). The sea gets darker the deeper you go.")

## 5. Key features

### Visual-novel onboarding

A guide character asks for your nickname and walks you through searching for your first anime, giving it a star rating and writing a one-line review. Then the guide joins you as the submarine descends into the sea. Dialogue appears in Korean or English with Japanese voice acting. You choose 코토리 or 나기 as your guide.

![DiveLog's guide picker](/assets/images/deepdivelog-onboarding-guide.webp "Picking a guide: you start with 코토리 or 나기.")
![The first record during DiveLog's onboarding](/assets/images/deepdivelog-onboarding-record.webp "The first record: a star rating and a one-line review.")
![The submarine heading into the sea during DiveLog's onboarding](/assets/images/deepdivelog-onboarding-dive.webp "The first dive: one logged title takes the submarine 50m down.")

### The submarine café and your bookshelf

The bookshelf in the submarine's café holds the anime you've logged. You can view it as a poster grid or a list, and filter by rating, genre, studio and format. Opening a title shows a Korean synopsis and its trailer.

![DiveLog submarine café](/assets/images/deepdivelog-cafe.webp "The submarine café")
![DiveLog bookshelf](/assets/images/deepdivelog-bookshelf.webp "Your bookshelf")

### The viewing room and shared collections

A hatch in the café floor leads down to the viewing room. Turning on the TV shows your collections. You can make lists that mix titles you've watched with ones you haven't. Friends can open a shared link without logging in and copy the collection into their own diary.

![DiveLog viewing room](/assets/images/deepdivelog-viewing-room.webp "The viewing room")
![DiveLog collection](/assets/images/deepdivelog-collection.webp "A collection")

### Start without an account

New visitors can start logging without signing up. If they sign up later, their records carry over to the account.

## 6. Feedback from friends

I shared it with a few close friends first. They asked for more characters and a sharing feature. I added a second guide, 나기, and share links for collections in response.

## 7. Tech stack and architecture

| Area | What I used |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, and my own design system built with Panda CSS |
| Server | One Cloudflare Worker serves both the static files and \`/api\` |
| Database | Cloudflare D1 (SQLite) |
| Anime data | AniList (search), TMDB (Korean titles and synopses) |
| Tests | Vitest |
| Art and voice | Codex image generation, AivisSpeech for the Japanese voice |
| Code | Claude Code |

### Three places it runs

DiveLog runs in three places: the React app in the browser (the client), a Cloudflare Worker that handles \`/api/*\` (the server), and a D1 database. One Worker serves both the static files and the API in a single deployment unit. The browser calls AniList directly for search. The Worker calls TMDB only when it needs a Korean title. Only the server's adapters access the database.

### Layers

I use the same layers for the client and server. The domain and use cases do not depend on React, \`fetch\` or D1. Use cases depend only on ports (interfaces). I choose each implementation in a single composition root.

![DiveLog's layers](/assets/images/deepdivelog-layers-en.webp "The client and the server are split into the same layers. Thin arrows are imports and calls, dashed ones implement a port, and thick ones are requests at run time.")

| Layer | Client (src/) | Server (worker/) |
| --- | --- | --- |
| Domain | \`domain/\`: depth, reviews, sorting and filters, Korean search matching | Imports the same files |
| Use cases | \`application/\`: \`diaryUseCases\`, \`collectionUseCases\` | \`application/\`: \`diaryService\`, \`collectionService\` |
| Ports | \`DiaryRepository\`, \`KeyValueStore\` and others | \`RecordRepository\`, \`UnitOfWork\` and others |
| Adapters | \`infrastructure/\`: HTTP, AniList, localStorage, audio | \`infrastructure/\`: D1, TMDB, edge cache |
| Delivery | \`presentation/\`: React screens and hooks | \`http/\`: router and routes |
| Composition root | \`app/container.ts\` | \`index.ts\` |

Screens only render. Hooks (\`useDiary\`, \`useCollections\`) manage state and call the use cases. Only the composition root may import an adapter. The rule is documented and enforced by \`pnpm lint\`, which resolves import paths to actual files and rejects imports that cross a layer.

I kept replaceable parts in the outer layers. Replacing D1 with another database requires changes only to \`worker/infrastructure/d1/\` and the composition root. A future React Native app could reuse the domain and use cases as they are.

### The contract between client and server

\`src/contract/api.ts\` defines the request and response types for every \`/api\` route. The client's HTTP adapters and the Worker's routes both import these types. If only one side changes a path or field, \`pnpm typecheck\` fails.

### Database

SQL files in \`migrations/\` define the tables. Repositories return a prepared SQL statement (an \`Operation\`) for each write without executing it immediately. A service collects the writes needed for one action and commits them through \`UnitOfWork\`. D1 runs them as a single batch. If any part fails, the whole batch rolls back. I use this for actions involving several tables, such as merging a visitor's records into an account at login or saving a shared collection into your own diary.

### Following one request: logging an anime

![The path one request takes when you log an anime](/assets/images/deepdivelog-request-en.webp "The numbers match the steps below. The thick line is the request from the browser to the Worker.")

1. Pressing log in the review sheet calls \`useDiary().addAnime()\`.
2. The use case \`diary.addRecord\` cleans up the review, waits for earlier writes to finish, and calls the \`DiaryRepository\` port.
3. \`HttpDiaryRepository\` converts the anime to a DTO and sends \`POST /diary/records\`.
4. The Worker's router passes the request to \`routes/diary.ts\`, which reads the session and calls \`diaryService\`.
5. The service checks the body and runs the \`Operation\` the repository returned.
6. The Worker returns the whole diary. The client updates its state and redraws the sea with the submarine 50m deeper.

### Tests

\`pnpm test\` runs in Node without a browser or external network access. It checks domain rules, use cases with in-memory fake ports, and the actual D1 SQL running on local SQLite. Contract tests connect the client's actual HTTP adapters to the Worker's actual routes within one process. CI runs lint, typecheck, test and build on every pull request.

## 8. Backlog (what's next)

I keep improving it with my friends' feedback, and I'm also working on the site's performance. Reopening on the same device used to take over 3 seconds and now opens straight in (3,069ms → 51ms, measured locally), and I'm building a workflow that checks the API's response times and Cloudflare's metrics every morning.

The health check runs on GitHub Actions. I picked the endpoints so that each one goes through a different part: static assets, the Worker, D1, the edge cache and TMDB. It sends each endpoint 5 requests, measures the median and the maximum, and marks a failure when one goes over its time budget. The results land as a table in the run's summary. This is the morning of 12/20, when all six came in under budget:

| Target | Median / max (ms) | Budget (ms) |
| --- | --- | --- |
| Home page | 38 / 176 | 800 |
| Diary | 30 / 70 | 1,500 |
| Shared page | 180 / 215 | 1,500 |
| Popular anime | 45 / 137 | 1,500 |
| Anime search | 115 / 128 | 2,000 |
| AniList (external) | 87 / 142 | 2,000 |

The same run reads Cloudflare's metrics. It puts the last 24 hours beside the 7 days before, to catch errors or responses slower than usual.

| Metric | Last 24 hours | Previous 7 days |
| --- | --- | --- |
| Worker requests | 378 | 219 |
| Failed requests (5xx, exceptions) | 0 | 0 |
| Worker response time p50 / p99 | 100ms / 1,112ms | 125ms / 2,110ms |
| D1 queries | 703 | 1,075 |
| Failed queries | 0 | 0 |

I'm thinking about adding storytelling, so that logging comes with a bit of story, and about logging manga and anime theme songs too.
`
