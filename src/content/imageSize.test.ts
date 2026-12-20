import { describe, expect, it } from 'vitest'
import { imageAspect } from './imageAspect'
import { readImageAspects, sizeFromHeader } from './imageSize'

const bytes = (...parts: (string | number[])[]) =>
  Uint8Array.from(
    parts.flatMap((p) => (typeof p === 'string' ? [...p].map((c) => c.charCodeAt(0)) : p)),
  )

describe('sizeFromHeader', () => {
  it('reads a lossy WebP (VP8)', () => {
    // RIFF size, WEBP, VP8 chunk + size, frame tag, start code, then 14-bit width and height
    const b = bytes(
      'RIFF',
      [0, 0, 0, 0],
      'WEBP',
      'VP8 ',
      [0, 0, 0, 0],
      [0, 0, 0],
      [0x9d, 0x01, 0x2a],
      [0x96, 0x01],
      [0xfa, 0x02],
    )
    expect(sizeFromHeader(b)).toEqual({ width: 406, height: 762 })
  })

  it('reads a lossless WebP (VP8L)', () => {
    // width-1 = 99 and height-1 = 49, packed as 14 + 14 bits after the 0x2f signature
    const bits = 99 | (49 << 14)
    const b = bytes(
      'RIFF',
      [0, 0, 0, 0],
      'WEBP',
      'VP8L',
      [0, 0, 0, 0],
      [0x2f],
      [bits & 0xff, (bits >> 8) & 0xff, (bits >> 16) & 0xff, (bits >> 24) & 0xff],
      [0, 0, 0, 0, 0],
    )
    expect(sizeFromHeader(b)).toEqual({ width: 100, height: 50 })
  })

  it('reads an extended WebP (VP8X)', () => {
    const b = bytes(
      'RIFF',
      [0, 0, 0, 0],
      'WEBP',
      'VP8X',
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0x3f, 0x05, 0x00],
      [0x7f, 0x02, 0x00],
    )
    expect(sizeFromHeader(b)).toEqual({ width: 1344, height: 640 })
  })

  it('reads a PNG', () => {
    const b = bytes(
      [0x89],
      'PNG',
      [0x0d, 0x0a, 0x1a, 0x0a],
      [0, 0, 0, 13],
      'IHDR',
      [0, 0, 4, 0x38],
      [0, 0, 2, 0x58],
    )
    expect(sizeFromHeader(b)).toEqual({ width: 1080, height: 600 })
  })

  it('reads a JPEG, skipping the segments before its frame', () => {
    const app0 = [0xff, 0xe0, 0, 4, 0, 0]
    const sof0 = [0xff, 0xc0, 0, 11, 8, 0x02, 0x58, 0x04, 0x38, 3, 0, 0, 0]
    expect(sizeFromHeader(bytes([0xff, 0xd8], app0, sof0))).toEqual({ width: 1080, height: 600 })
  })

  it('gives up on anything else', () => {
    expect(sizeFromHeader(bytes('GIF89a', [1, 0, 1, 0]))).toBeUndefined()
    expect(sizeFromHeader(new Uint8Array())).toBeUndefined()
  })
})

describe('readImageAspects', () => {
  it('keys each image in a folder by its served path', () => {
    const aspects = readImageAspects('public/assets/images', '/assets/images/')
    expect(aspects['/assets/images/deepdivelog-sea.webp']).toBeCloseTo(406 / 762)
  })
})

describe('imageAspect', () => {
  it('reads the build-time sizes through the virtual module', () => {
    expect(imageAspect('/assets/images/seoul-ai-club-toon-hand-sketch.webp')).toBeCloseTo(
      900 / 1200,
    )
  })

  it('is undefined for a remote or missing image', () => {
    expect(imageAspect('https://example.com/a.webp')).toBeUndefined()
    expect(imageAspect('/assets/images/no-such-image.webp')).toBeUndefined()
  })
})
