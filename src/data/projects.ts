// The projects page's copy, per language: side projects, built outside work.
// Work projects stay on the about page. Read it through projectsCopy() in
// src/content/service.ts.
import type { Lang } from '../shared/i18n'

export interface ProjectImage {
  /** Under public/. Stands beside the text on sm and up. */
  src: string
  width: number
  height: number
  /**
   * A 16:9 version for phones, where the image sits above the text as a
   * banner. Leave it out when `src` is already landscape.
   */
  banner?: string
  /**
   * `cover` fills its box (a screenshot); `contain` shows the whole picture on
   * the white thumbnail plate, as the post covers are (line art).
   */
  fit: 'cover' | 'contain'
  alt: string
}

export type ProjectKind = 'personal' | 'group'

export interface SideProject {
  /** The detail page is /projects/<slug>. The same in every language. */
  slug: string
  name: string
  year: string
  /** Whether I made it alone or with others. Shown as a chip on the card and the page. */
  kind: ProjectKind
  /** One line: what the project is for. */
  tagline: string
  /** One or two sentences on what it is like. */
  summary: string
  /** The live site, linked from the detail page. */
  url: string
  /** The link as shown on the card, without the scheme. */
  urlLabel: string
  image: ProjectImage
  /** Shown as tags. Product names, so the same in every language. */
  stack: string[]
  /** The detail page's body, in the article format (src/content/parser.ts), read at build time. */
  loadContent: () => Promise<string>
}

export interface ProjectsCopy {
  pageTitle: string
  heading: string
  intro: string
  /** Newest first. */
  projects: SideProject[]
}

const DIVELOG = {
  slug: 'divelog',
  year: '2026',
  kind: 'personal',
  url: 'https://deepdivelog.app',
  urlLabel: 'deepdivelog.app',
  // sea.jpg is the app's own 406px-wide screenshot: sharp in the 160px side
  // column, blurry stretched across a phone. The banner is the same strip of
  // the sea screen rebuilt at 1080px from the app's art.
  image: {
    src: '/assets/images/deepdivelog-sea.webp',
    width: 406,
    height: 762,
    banner: '/assets/images/deepdivelog-sea-banner.webp',
    fit: 'cover',
  },
  stack: ['React 19', 'TypeScript', 'Cloudflare Workers', 'D1'],
} as const

const SEOUL_AI_CLUB = {
  slug: 'seoul-ai-club',
  year: '2026',
  kind: 'group',
  url: 'https://seoulaiclub.com/blog/',
  urlLabel: 'seoulaiclub.com/blog',
  // The club site's own share image.
  image: { src: '/assets/images/seoul-ai-club-og.webp', width: 1200, height: 631, fit: 'contain' },
  stack: ['Astro', 'React 19', 'MDX', 'Cloudflare Pages'],
} as const

const ko: ProjectsCopy = {
  pageTitle: '프로젝트',
  heading: '프로젝트',
  intro: '퇴근 후 만든 것들',
  projects: [
    {
      ...DIVELOG,
      name: '다이브로그 · DiveLog',
      tagline: '애니메이션을 기록하고 친구와 공유하는 다이어리',
      summary: '애니메이션을 기록할 때마다 작은 잠수함이 한 칸씩 더 깊이 내려간다.',
      image: {
        ...DIVELOG.image,
        alt: '다이브로그의 바다 화면. 깊고 푸른 바다에 잠수함이 물고기, 해파리와 함께 떠 있다.',
      },
      stack: [...DIVELOG.stack],
      loadContent: () =>
        import('./project-content/divelog').then(({ divelogContent }) => divelogContent),
    },
    {
      ...SEOUL_AI_CLUB,
      name: '서울 AI 클럽 · Seoul AI Club',
      tagline: 'PM 다섯 명이 AI를 실험하는 스터디 모임',
      summary:
        '프로덕트 매니저 다섯 명이 모여 AI로 이것저것 실험하고, AI 에이전트와 바이브 코딩을 연습한다.',
      image: {
        ...SEOUL_AI_CLUB.image,
        alt: '손글씨로 "서울AI클럽"이라고 쓰고, 그 아래 "바이브코딩"이 떠 있는 모니터를 그린 그림',
      },
      stack: [...SEOUL_AI_CLUB.stack],
      loadContent: () =>
        import('./project-content/seoul-ai-club').then(
          ({ seoulAiClubContent }) => seoulAiClubContent,
        ),
    },
  ],
}

const en: ProjectsCopy = {
  pageTitle: 'Projects',
  heading: 'Projects',
  intro: 'Things I made after work',
  projects: [
    {
      ...DIVELOG,
      name: 'DiveLog',
      tagline: 'A diary for logging anime and sharing it with friends',
      summary: 'An anime diary where every title you log takes a little submarine one step deeper.',
      image: {
        ...DIVELOG.image,
        alt: "DiveLog's sea screen. A submarine floats in deep blue water with a fish and a jellyfish.",
      },
      stack: [...DIVELOG.stack],
      loadContent: () =>
        import('./project-content/en/divelog').then(({ divelogContentEn }) => divelogContentEn),
    },
    {
      ...SEOUL_AI_CLUB,
      name: 'Seoul AI Club',
      tagline: 'A study group of five PMs experimenting with AI',
      summary:
        'Five product managers get together to try things out with AI and practise vibe coding with AI agents.',
      image: {
        ...SEOUL_AI_CLUB.image,
        alt: 'A hand-drawn sign reading "Seoul AI Club" over a monitor that says "vibe coding" in Korean',
      },
      stack: [...SEOUL_AI_CLUB.stack],
      loadContent: () =>
        import('./project-content/en/seoul-ai-club').then(
          ({ seoulAiClubContentEn }) => seoulAiClubContentEn,
        ),
    },
  ],
}

export const projects: Record<Lang, ProjectsCopy> = { ko, en }
