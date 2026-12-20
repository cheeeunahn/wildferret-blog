<div align="center">

<img src="public/assets/images/wildferret-hero-greeting.webp" alt="A white ferret in round glasses and a tweed jacket waving beside a monitor of code" width="640" />

# wildferret-blog

[**blog.wildferret.dev**](https://blog.wildferret.dev/)

[![Astro](https://img.shields.io/badge/Astro_7-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![React](https://img.shields.io/badge/React_19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)

[한국어](#한국어) · [English](#english)

</div>

---

# 한국어

안녕하세요, 제 개인 블로그에 오신 걸 환영해요!<br />
들러 주셔서 고마워요 👋🏻

> [!NOTE]
> 스크립트 표, 프로젝트 트리, 아일랜드 표 전체는 코드에서 자동으로 만들어지기 때문에 아래
> [English](#english) 절에만 있어요. 두 언어의 내용이 다르면 English 쪽이 기준입니다.

## 🧰 기술 스택

| 레이어        | 선택                                                                      |
| ------------- | ------------------------------------------------------------------------- |
| 프레임워크    | Astro 7 (정적 출력, `@astrojs/cloudflare`로 배포)                         |
| UI            | React 19 아일랜드, TypeScript 5 (strict)                                  |
| 디자인 시스템 | [Astryx](https://github.com/facebook/astryx) (`@astryxdesign/core`)       |
| 스타일        | Astryx 시맨틱 컬러 토큰 위의 Tailwind CSS 4 (`@tailwindcss/vite`)         |
| 라우팅        | 파일 기반 (`src/pages/`), 언어별로 미리 렌더링한 트리 하나씩, 라우터 없음 |

## ✅ 준비물

- **Node.js 22.23.4 이상**: Astro 7.4가 요구해요 (`engines.node: >=22.23.4`).
- **pnpm 12**: `corepack enable`을 하면 Corepack이 고정된 버전을 알아서 켜 줘요. pnpm
  설정은 `package.json`이 아니라 `pnpm-workspace.yaml`에 있어요.

## 🚀 설치

```bash
pnpm install   # lefthook git 훅도 함께 설치돼요
```

## 📜 자주 쓰는 명령

| 명령         | 설명                                           |
| ------------ | ---------------------------------------------- |
| `pnpm dev`   | 개발 서버 (`astro dev`)                        |
| `pnpm build` | 타입 검사(`astro check`) 후 `dist/`로 빌드     |
| `pnpm lint`  | ESLint (저장소 자체 규칙 `eslint-rules/` 포함) |
| `pnpm test`  | Vitest: 단위·린트 규칙·스크립트·문서 테스트    |

전체 명령 목록과 프로젝트 구조는 아래 [English](#english) 절의 Scripts, Project layout에 있어요.

페이지와 컴포넌트는 `src/data`를 직접 읽지 않고 항상 `src/content/service.ts`를 거쳐요. 레이어
경계는 린트 규칙이 지켜요. [ADR 0001](docs/adr/0001-layered-architecture.md)을 참고하세요.

## 🌏 언어

모든 페이지는 세 번 빌드돼요. `/`의 한국어(정본), `/kr/…`의 같은 한국어, `/en/…`의 영어예요.
언어는 클라이언트 상태가 아니라 항상 URL에 담겨요. UI 문구는 모두 `src/copy/strings.ts`에 있어서,
번역이 빠지면 한국어가 `/en/`으로 새는 대신 타입 에러가 나요. 영어판이 없는 글은 영어 목록에서
그냥 빠져요.

## 🏝️ 렌더링 방식

모든 경로는 빌드할 때 실제 HTML 파일로 미리 렌더링되고, 무언가가 명시적으로 요청하지 않는 한
페이지는 JavaScript를 싣지 않아요. `.astro` 파일에서 쓰는 Astryx 표시용 컴포넌트(`Heading`,
`Text`, `ClickableCard`, …)는 정적 HTML로 렌더링되어 아무것도 싣지 않아요.

하이드레이션되는 아일랜드는 몇 개뿐이고, 각자 가능한 한 늦게 로드돼요. 목록과 이유는 아래
[English](#english) 절의 Rendering model 표에 있어요(코드에서 자동으로 만들어져요).

다른 곳의 `client:*`는 린트 규칙이 막아요. [CLAUDE.md](CLAUDE.md)의 Islands policy를 참고하세요.

## 🎨 디자인, 글꼴, 테마

이 사이트는 **Astryx**의 타이포그래피와 컴포넌트([ADR 0002](docs/adr/0002-astryx-design-system.md)),
그리고 Astryx [stone](https://astryx.atmeta.com/themes?theme=stone) 테마의 라이트·다크 색에 차분한
인디고 강조색을 더해 써요([ADR 0005](docs/adr/0005-stone-colors-and-astryx-lint.md)).
`src/styles/astryx/wildferretTheme.ts`의 테마는 `stoneColors.ts`에서 색을 가져오고, 웹폰트를 바꾸고,
타입 스케일의 기준을 16px로 올리고, 본문을 15px·행간 1.9로 맞춰요
([ADR 0007](docs/adr/0007-article-reading-type.md)). 모든 페이지는 768px 너비의 한 칼럼을 공유하고,
홈은 Astryx의 Library 템플릿을 따라 검색창, 카테고리 필, 선으로 나뉜 글 목록(왼쪽에 정사각형
그림, 오른쪽에 카테고리·제목·두 줄 요약·날짜)으로 이루어져 있어요
([ADR 0003](docs/adr/0003-library-layout-and-reading-scale.md),
[ADR 0006](docs/adr/0006-reading-layout-revisions.md)에서 수정).

Astryx 컴포넌트와 Astryx 시맨틱 토큰만 써요. 날 hex 값이나 Tailwind 기본 팔레트 클래스는 쓰지
않아요. 예전 토큰 이름(`text-ink-900`, `bg-paper-warm`, …)은 `global.css`에서 Astryx 토큰의
별칭으로 여전히 동작해요.

본문 글꼴은 **나눔스퀘어 네오**예요. `src/styles/global.css`에서 `@font-face`로 선언하고 네이버
웹폰트 CDN에서 받아요. 글꼴이 바뀌는 동안에는 `Base.astro`에서 jsDelivr로 불러오는
**Pretendard**가 대신 보여요.

다크 모드는 `color-scheme`을 따라요. Astryx 토큰이 `light-dark()` 값이라 `dark:` 변형이 거의
필요 없어요. `<head>`의 `is:inline` 스크립트가 첫 페인트 _전에_ 저장된 설정이나 시스템 설정을
읽어서, 밝은 화면이 번쩍이지 않아요. `ThemeToggle`은 테마를 바꾸고 선택을 `localStorage`에
저장해요. 독자가 직접 고르기 전까지는 OS 설정을 따라가요.

## ✍️ 글쓰기

글은 한국어로 써요. 글의 데이터는 모두 `src/data/`에 있어요:

1. `src/data/article-content/my-article.ts`를 만들고 본문을 템플릿 리터럴로 내보내요:
   ```ts
   export const myArticleContent = `...`
   ```
2. `src/data/articles.ts`에 `loadContent` 동적 import를 추가해요.
3. `articles` 배열 맨 앞에 메타데이터(`slug`, `title`, `subtitle`, `date`, `category`, 선택 사항인
   `cardImage`)와 로더를 담은 항목을 추가해요.

본문은 빌드할 때 `getStaticPaths`에서 읽어요. 그래서 `loadContent`가 깨지면 브라우저에서 조용히
망가지는 대신 `pnpm build`가 실패해요.

**영어판은 알아서 써져요.** 한국어 글을 커밋하면 git 훅이 번역을 두 번째 커밋으로 붙여요. 푸시할
때는 GitHub 워크플로가 훅이 놓친 걸 잡아요. 어느 쪽이든 사람이 PR에서 검토해요. 이미지 속 글자는
번역되지 않고, 나중에 한국어를 고쳐도 영어판에 반영되지 않아요. 번역된 글을 고쳤다면
`/translate-articles <slug>`를 다시 돌려 주세요. [CLAUDE.md](CLAUDE.md)의 Automatic Translation을
참고하세요.

**카드 썸네일도 마찬가지예요.** `cardImage` 없이 커밋한 글에는 커밋이 하나 더 붙어요. Codex CLI가
`scripts/card-image-prompt.md`의 공용 프롬프트로, 기존 카드와 같은 화풍으로 글 요약을 보고 그려요.
다시 그리려면 `pnpm card:generate <slug>`를 실행하세요. 로그인된 `codex`가 필요하고, 푸시하기 전에
그림을 꼭 확인하세요. [CLAUDE.md](CLAUDE.md)의 Card Images를 참고하세요.

### 본문 형식

블록은 빈 줄로 나눠요. 지원하는 문법:

| 문법                                    | 렌더링 결과                                                                   |
| --------------------------------------- | ----------------------------------------------------------------------------- |
| `## 제목` / `### 제목`                  | 절 제목                                                                       |
| `## 라벨 \| 제목 \| 설명`               | 파트 제목: 작은 강조 라벨, 큰 제목, 선택인 설명 한 줄                         |
| `> text`                                | 인용                                                                          |
| `- item`                                | 순서 없는 목록 (한 블록 안의 연속된 줄)                                       |
| `1. item`                               | 순서 있는 목록                                                                |
| `\| a \| b \|`                          | 표 (파이프로 구분된 연속된 줄)                                                |
| `---`                                   | 가로 구분선                                                                   |
| `~~~lang … ~~~`                         | 코드 블록 — 템플릿 리터럴 안에서 이스케이프하지 않도록 백틱 대신 `~~~`를 써요 |
| `![alt](path "caption")`                | 이미지, 한 블록에 단독으로. 캡션은 선택                                       |
| `[carousel]` + 이미지 줄                | 옆으로 넘기는 슬라이드, 이미지 하나에 한 장. ‹ › 버튼과 장 수 표시            |
| `**bold**`, `` `code` ``, `[text](url)` | 인라인 서식                                                                   |
| 본문 맨 앞의 `## 요약` + `- ` 목록      | 요약 카드 (제목은 TL;DR이나 Summary여도 돼요). 바로 뒤의 `---`는 빠져요       |

빈 줄 없이 이어진 이미지 줄이 두 개 이상이면 한 줄에 나란히 놓이고(휴대폰에서는 위아래로 쌓여요),
각자 캡션을 가져요. 한 줄 안의 이미지는 높이가 같고, 너비는 빌드가 파일에서 읽은 비율로 정해져요
(`src/content/imageSize.ts`). 파싱과 안전한 인라인 서식은 `src/content/parser.ts`에 있어요.

### 이미지와 링크

이미지는 `public/assets/images/`에 넣고, `articles.ts`에서는 슬래시로 시작하되 base 접두사 없이
적어요(예: `/assets/images/my-image.png`). 모든 에셋 URL은 렌더링할 때 `src/shared/assetUrl.ts`의
`resolveAssetUrl()`이 처리해요. 상대 URL에는 base 경로를 붙이고, `https://`로 시작하는 절대 URL과
`#fragment`는 그대로 둬요.

같은 글의 다른 절로 가려면 그 제목의 프래그먼트를 써요: `[지시 파일 정리 기준](#지시-파일-정리-기준)`.
모든 `##`/`###` 제목은 텍스트로 `id`를 얻어요(소문자로, 문장부호는 빼고, 공백은 하이픈으로. 한글은
그대로). 그래서 번역본은 자기 제목의 프래그먼트로 링크해요. 제목을 바꾸면 프래그먼트도 바뀌고,
아무것도 가리키지 않는 `#` 링크가 남아 있으면 `pnpm test`가 실패해요.

내부 _경로_ 링크는 별개의 문제예요. Astro는 `<a href>`에 base 경로를 붙여 주지 않고, 링크는 독자가
들어온 언어도 유지해야 해요. `src/shared/i18n.ts`의 `localeHref(locale, '/about')`을 쓰고, 내비게이션
강조에는 `isActiveInLocale()`을 써요. 맨 `href="/about"`이나 하드코딩한 base 경로는 절대 쓰지
마세요. 둘 다 린트 규칙이 잡아요.

## ☁️ 배포

사이트는 루트 경로의 Cloudflare Worker 하나로 배포돼요. 그래서
[`astro.config.mjs`](astro.config.mjs)는 기본으로 `base: '/'`를 써요. 경로 접두사 아래에서 사이트를
서빙하는 호스트용으로 빌드하려면 `BASE_PATH` 환경 변수를 설정하세요. base를 신경 쓰는 모든 코드는
`import.meta.env.BASE_URL`을 읽어요. 에셋은 `resolveAssetUrl()`, 내부 링크는 `localeHref()` /
`href()`를 거쳐요.

Astro는 페이지마다 HTML 파일을 하나씩 미리 렌더링하고(`dist/client/about/index.html`,
`dist/client/en/article/<slug>/index.html`, …) 정적 에셋으로 서빙해요. 그래서 깊은 링크가 바로
열리고, 관리할 SPA 리다이렉트 장치도 없어요. 모르는 경로에는 미리 렌더링한
`dist/client/404.html`이 나가요. Worker 코드로 실행되는 경로는 없고, `@astrojs/cloudflare` 어댑터는
정적 파일을 Worker용으로 묶기만 해요.

## 🧪 테스트와 검사

`pnpm test`는 글 파서(블록 나누기, 코드 블록, 안전한 인라인 서식), 콘텐츠 서비스, i18n, 기기 내
요약기, 린트 규칙, 스크립트를 다뤄요. 글 문법을 늘릴 때는 파서 테스트 케이스를 추가하세요.
`scripts/docs.test.js`는 이 README와 `CLAUDE.md`를 검사해요. 생성 블록이 최신인지, 백틱으로 적은
경로·스크립트·함수 이름이 아직 코드에 있는지, `CLAUDE.md`가 크기 한도 안에 있고 README 문장을
되풀이하지 않는지 봐요.

git 훅(lefthook)은 커밋할 때 `eslint --fix`, Prettier, 낡은 코드 검사(`scripts/stale-check.mjs`:
Claude Code가 스테이징된 변경에서 틀려진 주석과 안 쓰는 코드를 찾아요)를 돌리고, 그다음 카드 이미지,
번역, 문서 동기화 훅을 돌려요. 푸시 전에는 번역 검사, 문서 검사(`pnpm docs:status`), `pnpm build`,
`pnpm test`를 돌려요.

[`docs/sbom/`](docs/sbom/README.md)의 소프트웨어 자재 명세서(SBOM)는 `pnpm sbom:write`가 락파일에서
만들어요. `pnpm-lock.yaml`이 바뀌는 PR에서는 다시 돌려 주세요.

## 🤖 자동화

GitHub Actions 다섯 개가 연결돼 있어요:

- [`ci.yml`](.github/workflows/ci.yml)은 모든 PR과 `main` 푸시에서 `pnpm lint`와 `pnpm test`를
  돌려요. 푸시 전 훅은 `--no-verify`로 건너뛸 수 있지만, 이건 못 건너뛰어요.
- [`claude-code-review.yml`](.github/workflows/claude-code-review.yml)은 봇이 연 것을 뺀 모든 PR을
  리뷰해요(Renovate PR은 건너뛰어요).
- [`claude.yml`](.github/workflows/claude.yml)은 이슈, PR, 리뷰 댓글의 `@claude` 멘션에 답해요.
- [`translate-articles.yml`](.github/workflows/translate-articles.yml)은 영어판 없이 푸시된 한국어
  글의 영어판을 써요.
- [`sync-docs.yml`](.github/workflows/sync-docs.yml)은 저장소 구조를 바꾸는 푸시 뒤에 README와
  CLAUDE.md를 갱신해요.

의존성 업데이트는 [`renovate.json`](renovate.json)으로 설정한 Renovate가 맡아요. pnpm 12가 하루가
안 된 릴리스는 설치를 거부하기 때문에, 릴리스가 하루 지난 뒤에만 PR을 열어요. 또 Astryx 패키지들,
그리고 Astro와 `wrangler`를 묶어서, 함께 움직여야 하는 패키지가 PR 하나로 오게 해요.

아래 English 절의 스크립트·아일랜드 표와 프로젝트 트리는 `<!-- docs:… -->` 마커 사이에서 코드로부터
만들어져요. 행이 아니라 설명을 고치세요. 나머지 문서는 파일, 스크립트, 아일랜드, 외부 호스트가
바뀔 때마다 `/sync-docs`가 검토해요. 그런 커밋 직후에 로컬 git 훅이 돌고, 훅이 놓친 건 워크플로가
잡아요. [CLAUDE.md](CLAUDE.md)의 Docs Sync를 참고하세요.

<p align="right"><a href="#wildferret-blog">↑ 맨 위로</a></p>

---

# English

Hi there, and welcome to my personal blog!<br />
Thanks for stopping by 👋🏻

## 🧰 Tech stack

| Layer         | Choice                                                                  |
| ------------- | ----------------------------------------------------------------------- |
| Framework     | Astro 7 (static output, deployed with `@astrojs/cloudflare`)            |
| UI            | React 19 islands, TypeScript 5 (strict)                                 |
| Design system | [Astryx](https://github.com/facebook/astryx) (`@astryxdesign/core`)     |
| Styling       | Tailwind CSS 4 (`@tailwindcss/vite`) on Astryx's semantic color tokens  |
| Routing       | File-based (`src/pages/`), one prerendered tree per language, no router |

## ✅ Prerequisites

- **Node.js 22.23.4+**: required by Astro 7.4 (`engines.node: >=22.23.4`).
- **pnpm 12**: Corepack enables the pinned version automatically with
  `corepack enable`. pnpm settings live in `pnpm-workspace.yaml`, not in
  `package.json`.

## 🚀 Setup

```bash
pnpm install   # also installs the lefthook git hooks
```

## 📜 Scripts

<!-- docs:scripts:start -->
<!-- Generated by `pnpm docs:write` from the code; only the prose cells are kept. Edit those, not the rows. -->

| Command                   | Description                                                               |
| ------------------------- | ------------------------------------------------------------------------- |
| `pnpm dev`                | Dev server (`astro dev`)                                                  |
| `pnpm build`              | Type-check (`astro check`) and production build to `dist/`                |
| `pnpm preview`            | Serve the production build locally, at the configured base path           |
| `pnpm lint`               | ESLint, including the repo's own convention rules (`eslint-rules/`)       |
| `pnpm format`             | Prettier over the repo, rewriting files                                   |
| `pnpm format:check`       | Check formatting without writing (what CI would see)                      |
| `pnpm test`               | Vitest: unit, lint-rule, script and docs tests                            |
| `pnpm translation:status` | List the articles that have no English version yet                        |
| `pnpm translate`          | Write the missing English versions (opens Claude Code)                    |
| `pnpm card:status`        | List the articles that have no card thumbnail yet                         |
| `pnpm card:generate`      | Draw the missing card thumbnails with the Codex CLI                       |
| `pnpm sbom:write`         | Regenerate `docs/sbom/` (CycloneDX SBOM + summary) after a dep change     |
| `pnpm docs:status`        | Is README.md / CLAUDE.md in step with the repo? (`--json` for detail)     |
| `pnpm docs:write`         | Rebuild the generated blocks in README.md and CLAUDE.md                   |
| `pnpm docs:sync`          | Review and update both docs after a structural change (opens Claude Code) |
| `pnpm stale:check`        | Check the staged change for stale comments and unused code (Claude Code)  |
| `pnpm astro`              | The Astro CLI directly                                                    |
| `pnpm astryx component X` | Astryx component API docs for `X`                                         |
| `pnpm theme:build`        | Rebuild `src/styles/astryx/wildferret.theme.css` after a theme edit       |

<!-- docs:scripts:end -->

## 🗂️ Project layout

<!-- docs:layout:start -->
<!-- Generated by `pnpm docs:write` from the code; only the prose cells are kept. Edit those, not the rows. -->

```
public/
├── assets/
│   ├── audio/                 # The about hero's ambient sound
│   └── images/                # Article covers and other site imagery
├── _headers                   # Security headers, incl. the CSP
└── favicon.svg                # Site icon (must stay at root)
src/
├── client/summarizer.ts       # Chrome built-in AI calls
├── components/
│   ├── AboutView.astro        # About page markup, mounted by /about and /[lang]/about
│   ├── AiSummary.tsx          # Island: on-device "Summarize with AI"
│   ├── ArticleBody.astro      # A body in the article format, rendered — shared by posts and project pages
│   ├── ArticleCard.astro      # A post row on the home list
│   ├── ArticleMarkdown.tsx    # Article lists through Astryx Markdown — static, not an island
│   ├── ArticleView.astro      # Article page markup (header, body, AI summary)
│   ├── CarouselButton.tsx     # A carousel's arrow IconButton — static, not an island
│   ├── CategoryFilter.tsx     # Island: home search + category pills
│   ├── FerretHero.astro       # The about page's interactive ferret illustration
│   ├── HeroSoundButton.tsx    # The hero's sound IconButton — static, not an island
│   ├── HomeView.astro         # Home page markup, mounted by / and /[lang]/
│   ├── LangSwitcher.astro     # Header language menu (plain links, no JS)
│   ├── NavMenu.astro          # Phone-only header menu of the page tabs (plain links, no JS)
│   ├── ProjectView.astro      # Project detail page markup, mounted by /projects/:slug
│   ├── ProjectsView.astro     # Projects page markup, mounted by /projects and /[lang]/projects
│   └── ThemeToggle.tsx        # Island: light/dark switch
├── content/                   # Logic, run at build time
│   ├── imageAspect.ts         # An image's width ÷ height, from virtual:image-aspects
│   ├── imageSize.ts           # Reads image sizes from file headers, for the build
│   ├── parser.ts              # Article-content parser, safe inline formatter
│   └── service.ts             # articlesIn / langsForSlug / localizeArticle / aboutCopy / projectsCopy
├── copy/strings.ts            # All UI text, per language
├── data/                      # Pure data, no logic
│   ├── article-content/       # One file per article body; English in en/ (+ its own README)
│   ├── project-content/       # One body per project page; English in en/
│   ├── about.ts               # About-page copy, per language
│   ├── articleTypes.ts        # `Article` types and the category list
│   ├── articles.ts            # Article[] (newest first)
│   └── projects.ts            # Projects-page copy (side projects), per language
├── directives/summarizer.ts   # client:summarizer, hydrates AiSummary only where Chrome's AI exists
├── layouts/Base.astro         # <head>, header, footer, <slot /> — the shared shell
├── pages/                     # File-based routes; each page is a thin wrapper
│   ├── [lang]/                # The same pages under /kr/… and /en/…
│   ├── article/[slug].astro   # /article/:slug
│   ├── projects/[slug].astro  # /projects/:slug
│   ├── 404.astro              # One page for every miss, in both languages
│   ├── about.astro            # /about
│   ├── index.astro            # /                (Korean, canonical)
│   └── projects.astro         # /projects
├── shared/                    # Pure helpers, importable from any layer
│   ├── assetUrl.ts            # Deployment-safe asset URL resolver
│   ├── i18n.ts                # Locales and language-aware hrefs
│   └── siteUrl.ts             # href / toAppPath — base-aware routes
└── styles/
    ├── astryx/                # The Astryx theme (source + built CSS)
    └── global.css             # Layered imports, webfonts, token aliases
docs/
├── adr/                       # Architecture decision records
├── sbom/                      # Generated SBOM — do not edit by hand
└── trd/                       # Technical requirements (Astryx migration)
eslint-rules/                  # Repo-local lint rules (layers, islands, links, XSS, Astryx colors and type)
scripts/                       # Translation, card images, docs sync (status + hooks), stale-code check, SBOM
```

<!-- docs:layout:end -->

Pages and components read data through `src/content/service.ts`, never from
`src/data` directly. A lint rule enforces the layer boundaries. See
[ADR 0001](docs/adr/0001-layered-architecture.md).

## 🌏 Languages

Every page is built three times: Korean at `/` (canonical), the same Korean at
`/kr/…`, and English at `/en/…`. Language lives in the URL, never in client
state. All UI text is in `src/copy/strings.ts`, so a missing translation is a
type error rather than Korean leaking into `/en/`. A post with no English
version is simply left out of the English index.

## 🏝️ Rendering model

Every route is prerendered to a real HTML file at build time, and pages ship no
JavaScript unless something explicitly asks for it. Astryx display components
(`Heading`, `Text`, `ClickableCard`, …) used in `.astro` files render to static
HTML and ship nothing.

There are exactly three hydrated islands, each loaded as late as it can be:

<!-- docs:islands:start -->
<!-- Generated by `pnpm docs:write` from the code; only the prose cells are kept. Edit those, not the rows. -->

| Island           | Hydration           | Why                                                                   |
| ---------------- | ------------------- | --------------------------------------------------------------------- |
| `ThemeToggle`    | `client:only`       | Reads `document` on first render; its wrapper reserves header space   |
| `CategoryFilter` | `client:load`       | The home toolbar is on screen at once; it only sets `hidden` on cards |
| `AiSummary`      | `client:summarizer` | Loads only in browsers that have Chrome's built-in AI                 |

<!-- docs:islands:end -->

A lint rule rejects `client:*` anywhere else. See the Islands policy in
[CLAUDE.md](CLAUDE.md).

## 🎨 Design, fonts and theme

The site uses **Astryx's** typography and components
([ADR 0002](docs/adr/0002-astryx-design-system.md)) and the colors of Astryx's
[stone](https://astryx.atmeta.com/themes?theme=stone) theme, light and dark, with a muted
indigo accent of our own ([ADR 0005](docs/adr/0005-stone-colors-and-astryx-lint.md)). The
theme in `src/styles/astryx/wildferretTheme.ts` takes those colors from
`stoneColors.ts`, swaps in the webfont, raises the type scale's base to 16px, and sets article text at 15px on a 1.9 line height
([ADR 0007](docs/adr/0007-article-reading-type.md)). Every page shares one 768px column, and the home page is a
search box, category pills and a ruled list of posts (square artwork left; category, title, a
two-line summary and the date right), after Astryx's Library template
([ADR 0003](docs/adr/0003-library-layout-and-reading-scale.md), revised by
[ADR 0006](docs/adr/0006-reading-layout-revisions.md)).

Use Astryx components and Astryx semantic tokens only: no raw hex values and no
stock Tailwind palette classes. The older token names (`text-ink-900`,
`bg-paper-warm`, …) still work, as aliases of Astryx tokens in `global.css`.

Body text is **NanumSquare Neo**, declared with `@font-face` in
`src/styles/global.css` and served from Naver's webfont CDN. **Pretendard**
(loaded via `<link>` from jsDelivr in `Base.astro`) is the fallback that renders
during the swap.

Dark mode follows `color-scheme`: Astryx's tokens are `light-dark()` values, so
almost nothing needs a `dark:` variant. An `is:inline` script in `<head>`
resolves the saved or system preference _before_ first paint, so there is no
light flash. `ThemeToggle` flips the theme and saves the choice to
`localStorage`. Until the reader picks a side, it keeps following the OS.

## ✍️ Writing articles

Write the post in Korean. Its data lives entirely in `src/data/`:

1. Create `src/data/article-content/my-article.ts` and export the body as a template literal:
   ```ts
   export const myArticleContent = `...`
   ```
2. Add a `loadContent` dynamic import in `src/data/articles.ts`.
3. Prepend an entry to the `articles` array with its metadata (`slug`, `title`,
   `subtitle`, `date`, `category`, optional `cardImage`) and the loader.

Bodies are read at build time in `getStaticPaths`, so a broken `loadContent`
fails `pnpm build` instead of degrading in the browser.

**The English version is written for you.** Commit the Korean post and a git
hook adds the translation as a second commit. On push, a GitHub workflow
catches anything the hook missed. Either way a human reviews it in the PR. Text
baked into images is not translated, and later edits to the Korean are not
synced. Re-run `/translate-articles <slug>` when you change a translated post.
See Automatic Translation in [CLAUDE.md](CLAUDE.md).

**So is the card thumbnail.** A post committed with no `cardImage` gets one as
another commit: the Codex CLI draws it from the post's summary, in the style of
the existing cards, using the shared prompt in `scripts/card-image-prompt.md`.
Run `pnpm card:generate <slug>` to redraw one. Needs a logged-in `codex`; look
at the image before you push. See Card Images in [CLAUDE.md](CLAUDE.md).

### Content format

Blocks are separated by blank lines. Supported syntax:

| Syntax                                  | Renders as                                                                               |
| --------------------------------------- | ---------------------------------------------------------------------------------------- |
| `## Heading` / `### Heading`            | Section headings                                                                         |
| `## label \| title \| note`             | Part title: a small accent label, a large title, an optional note line                   |
| `> text`                                | Blockquote                                                                               |
| `- item`                                | Unordered list (consecutive lines in one block)                                          |
| `1. item`                               | Ordered list                                                                             |
| `\| a \| b \|`                          | Table (consecutive pipe-delimited lines)                                                 |
| `---`                                   | Horizontal divider                                                                       |
| `~~~lang … ~~~`                         | Fenced code block — use `~~~`, not backticks, to avoid escaping inside template literals |
| `![alt](path "caption")`                | Image, in a block of its own; the caption is optional                                    |
| `[carousel]` + image lines              | Slides that scroll sideways, one image each, with ‹ › buttons and a count                |
| `**bold**`, `` `code` ``, `[text](url)` | Inline formatting                                                                        |
| `## 요약` + `- ` list, opening the body | Summary card (the heading may also be TL;DR or Summary); a `---` after it is dropped     |

Two or more image lines with no blank line between them sit side by side as one
row (stacked on a phone), each with its own caption. In the row every image is
as tall as the others, its width set by its shape, which the build reads from
the file (`src/content/imageSize.ts`). Parsing and safe inline formatting live
in `src/content/parser.ts`.

### Images and links

Put images in `public/assets/images/` and reference them in `articles.ts` with a
leading slash and no base prefix (e.g. `/assets/images/my-image.png`). Every
asset URL is resolved at render time by `resolveAssetUrl()` in
`src/shared/assetUrl.ts`, which prepends the base path for relative URLs and
passes absolute `https://` URLs and `#fragment`s through unchanged.

To link to a section of the same post, use its heading's fragment:
`[지시 파일 정리 기준](#지시-파일-정리-기준)`. Every `##`/`###` heading gets an
`id` from its text (lowercased, punctuation dropped, spaces as hyphens; Korean
stays as written), so a translation links to its own heading's fragment.
Renaming a heading renames its fragment, and `pnpm test` fails on any `#` link
left pointing at nothing.

Internal _route_ links are a separate concern. Astro does not prefix `<a href>`
with the base path, and a link must also keep the reader in the language they
arrived in. Use `localeHref(locale, '/about')` from `src/shared/i18n.ts` (and
`isActiveInLocale()` for nav highlighting). Never write a bare `href="/about"`,
and never hardcode a base path prefix. A lint rule catches both.

## ☁️ Deployment

The site is deployed as one Cloudflare Worker at the root path, so
[`astro.config.mjs`](astro.config.mjs) uses `base: '/'` by default. Set the
`BASE_PATH` env var to build for a host that serves the site under a path
prefix. Everything base-aware reads `import.meta.env.BASE_URL`, via
`resolveAssetUrl()` for assets and `localeHref()` / `href()` for internal links.

Astro prerenders one HTML file per page (`dist/client/about/index.html`,
`dist/client/en/article/<slug>/index.html`, …), served as static assets, so deep
links resolve directly and there is no SPA redirect shim to maintain. Unknown
paths get the prerendered `dist/client/404.html`.
No route runs as Worker code; the `@astrojs/cloudflare` adapter only packages
the static files for the Worker.

## 🧪 Tests and checks

`pnpm test` covers the article parser (block splitting, fenced code, the safe
inline formatter), the content service, i18n, the on-device summarizer, the
lint rules, and the scripts. Add parser cases when
extending the supported article syntax.
`scripts/docs.test.js` checks this README and `CLAUDE.md`: the generated blocks
are current, every path, script and function name they put in backticks is
still in the code, and `CLAUDE.md` stays under its size budget and repeats no
README sentence.

Git hooks (lefthook) run `eslint --fix`, Prettier and the stale-code check
(`scripts/stale-check.mjs`: Claude Code reviews the staged change for comments
it made untrue and code it left unused) on commit, then the card-image,
translation and docs-sync hooks. Before a push they run the
translation check, the docs check (`pnpm docs:status`), `pnpm build` and
`pnpm test`.

The software bill of materials in [`docs/sbom/`](docs/sbom/README.md) is
generated from the lockfile by `pnpm sbom:write`. Re-run it in any PR that changes
`pnpm-lock.yaml`.

## 🤖 Automation

Five GitHub Actions are wired up:

- [`ci.yml`](.github/workflows/ci.yml) runs `pnpm lint` and `pnpm test` on
  every PR and every push to `main`. The pre-push hook can be skipped with
  `--no-verify`; this cannot.
- [`claude-code-review.yml`](.github/workflows/claude-code-review.yml) reviews
  every pull request not opened by a bot (Renovate's are skipped).
- [`claude.yml`](.github/workflows/claude.yml) responds to `@claude` mentions in
  issues, PRs, and review comments.
- [`translate-articles.yml`](.github/workflows/translate-articles.yml) writes the
  English version of any Korean post pushed without one.
- [`sync-docs.yml`](.github/workflows/sync-docs.yml) updates this README and
  CLAUDE.md after a push that changes the repo's structure.

Dependency updates come from Renovate, configured in
[`renovate.json`](renovate.json). It opens a PR only once a release is a day
old, because pnpm 12 refuses to install anything newer, and it groups the
Astryx packages, and Astro with `wrangler`, so packages that must move together
arrive in one PR.

The tables of scripts and islands and the project tree above are generated
from the code, between `<!-- docs:… -->` markers. Edit their descriptions, not
their rows. The rest of both docs is reviewed by `/sync-docs` whenever files,
scripts, islands or external hosts change. A local git hook runs it right after
such a commit, and the workflow catches anything the hook missed. See Docs Sync
in [CLAUDE.md](CLAUDE.md).

<p align="right"><a href="#wildferret-blog">↑ Back to top</a></p>
