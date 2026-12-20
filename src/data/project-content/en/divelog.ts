export const divelogContentEn = `
## Summary

- An anime diary that makes keeping a watch log feel like a game. Each title you log takes the submarine 50m deeper.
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

![The submarine on DiveLog's sea screen](/assets/images/deepdivelog-sea-banner.webp "The sea screen. The more you log, the deeper the submarine goes.")

## 5. Key features

### Visual-novel onboarding

A guide character asks for your nickname and walks you through searching for your first anime, giving it a star rating and writing a one-line review. Then the guide joins you as the submarine descends into the sea. Dialogue appears in Korean or English with Japanese voice acting. You choose 코토리 or 나기 as your guide.

### The submarine café and your bookshelf

The bookshelf in the submarine's café holds the anime you've logged. You can view it as a poster grid or a list, and filter by rating, genre, studio and format. Opening a title shows a Korean synopsis and its trailer.

![DiveLog onboarding](/assets/images/deepdivelog-onboarding.webp "Onboarding: 코토리 asks for your nickname.")
![DiveLog submarine café](/assets/images/deepdivelog-cafe.webp "The submarine café")
![DiveLog bookshelf](/assets/images/deepdivelog-bookshelf.webp "Your bookshelf")

### The viewing room and shared collections

A hatch in the café floor leads down to the viewing room. Turning on the TV shows your collections. You can make lists that mix titles you've watched with ones you haven't. Friends can open a shared link without logging in and copy the collection into their own diary.

![DiveLog viewing room](/assets/images/deepdivelog-viewing-room.webp "The viewing room")
![DiveLog collection](/assets/images/deepdivelog-collection.webp "A collection")

### Start without an account

New visitors can start logging without signing up. If they sign up later, their records carry over to the account.

## 6. Feedback from friends

I shared it with a few close friends first. They asked for more characters and a way to share with friends. Based on their feedback, I added a second guide, 나기, and share links for collections.

## 7. Tech stack and architecture

| Area | What I used |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, and a design system of my own built on Panda CSS |
| Server | One Cloudflare Worker serves both the static files and \`/api\` |
| Database | Cloudflare D1 (SQLite) |
| Anime data | AniList (search), TMDB (Korean titles and synopses) |
| Tests | Vitest |
| Art and voice | Codex image generation, AivisSpeech for the Japanese voice |
| Code | Claude Code |

### Three places it runs

DiveLog runs in three places: the React app in the browser (the client), a Cloudflare Worker behind \`/api/*\` (the server), and a D1 database. One Worker serves both the static files and the API, so there is one thing to deploy. The browser calls AniList directly for search, and the Worker asks TMDB only when it needs a Korean title. Only the server's adapters touch the database.

### Layers

The client and the server are split the same way. The domain and the use cases know nothing about React, \`fetch\` or D1. Use cases depend only on ports (interfaces), and one place, the composition root, decides which implementation plugs into each.

![DiveLog's layers](/assets/images/deepdivelog-layers-en.webp "The client and the server are split into the same layers. Thin arrows are imports and calls, dashed ones implement a port, and thick ones are requests at run time.")

| Layer | Client (src/) | Server (worker/) |
| --- | --- | --- |
| Domain | \`domain/\`: depth, reviews, sorting and filters, Korean search matching | Imports the same files |
| Use cases | \`application/\`: \`diaryUseCases\`, \`collectionUseCases\` | \`application/\`: \`diaryService\`, \`collectionService\` |
| Ports | \`DiaryRepository\`, \`KeyValueStore\` and others | \`RecordRepository\`, \`UnitOfWork\` and others |
| Adapters | \`infrastructure/\`: HTTP, AniList, localStorage, audio | \`infrastructure/\`: D1, TMDB, edge cache |
| Delivery | \`presentation/\`: React screens and hooks | \`http/\`: router and routes |
| Composition root | \`app/container.ts\` | \`index.ts\` |

Screens only draw. Hooks (\`useDiary\`, \`useCollections\`) hold the state and call the use cases. Only the composition root may import an adapter. The rule isn't just written down: \`pnpm lint\` resolves every import to a real file and fails on one that crosses a layer.

I split it this way to keep the parts that might change at the edges. Swapping D1 for another database means changing \`worker/infrastructure/d1/\` and the composition root. A React Native app later could reuse the domain and the use cases as they are.

### The contract between client and server

\`src/contract/api.ts\` holds the request and response types of every \`/api\` route. The client's HTTP adapters and the Worker's routes both take their types from it, so if one side changes a path or a field and the other doesn't, \`pnpm typecheck\` fails.

### Database

The tables are defined by SQL files in \`migrations/\`. Repositories don't run a write right away; they return a prepared statement (an \`Operation\`). A service collects the writes one action needs and commits them through \`UnitOfWork\`, which D1 runs as a single batch. If any part fails, all of it rolls back. Actions that touch several tables work this way, such as merging a visitor's records into an account at login, or saving a shared collection into your own diary.

### Following one request: logging an anime

1. Pressing log in the review sheet calls \`useDiary().addAnime()\`.
2. The use case \`diary.addRecord\` cleans up the review, waits for earlier writes to finish, and calls the \`DiaryRepository\` port.
3. \`HttpDiaryRepository\` turns the anime into a DTO and sends \`POST /diary/records\`.
4. The Worker's router hands it to \`routes/diary.ts\`, which reads the session and calls \`diaryService\`.
5. The service checks the body and runs the \`Operation\` the repository returned.
6. The Worker answers with the whole diary, the client updates its state, and the sea is redrawn with the submarine 50m deeper.

### Tests

\`pnpm test\` runs in Node with no browser and no outside network. It checks the domain rules, the use cases on in-memory fake ports, and the real D1 SQL on a local SQLite. Contract tests wire the client's real HTTP adapters to the Worker's real routes in one process. CI runs lint, typecheck, test and build on every pull request.

## 8. Timeline

| Date | What happened |
| --- | --- |
| 11/25 | Prototype |
| 11/28 | Moved into its own repo; collections, the viewing room and share links |
| 12/5 | English version |
| 12/6 | Second guide, 나기 |
| 12/13 | Settings redesign; the current version |

## 9. Backlog

These came from my friends' feedback.

- Logging manga
- Anime theme songs
- Expanding the story around your records
`
