import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

interface Size {
  width: number
  height: number
}

const ascii = (b: Uint8Array, at: number, n: number) =>
  String.fromCharCode(...b.subarray(at, at + n))
const le16 = (b: Uint8Array, at: number) => b[at] | (b[at + 1] << 8)
const le24 = (b: Uint8Array, at: number) => b[at] | (b[at + 1] << 8) | (b[at + 2] << 16)
const be16 = (b: Uint8Array, at: number) => (b[at] << 8) | b[at + 1]
const be32 = (b: Uint8Array, at: number) =>
  ((b[at] << 24) | (b[at + 1] << 16) | (b[at + 2] << 8) | b[at + 3]) >>> 0

/**
 * An image's pixel size, read from its header: WebP (lossy, lossless and
 * extended), PNG and JPEG. Undefined for anything else or a header it cannot
 * read, so a caller can fall back rather than fail the build.
 */
export function sizeFromHeader(b: Uint8Array): Size | undefined {
  if (b.length >= 30 && ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 4) === 'WEBP') {
    const chunk = ascii(b, 12, 4)
    if (chunk === 'VP8 ') return { width: le16(b, 26) & 0x3fff, height: le16(b, 28) & 0x3fff }
    if (chunk === 'VP8L') {
      const bits = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24)
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 }
    }
    if (chunk === 'VP8X') return { width: le24(b, 24) + 1, height: le24(b, 27) + 1 }
    return undefined
  }
  if (b.length >= 24 && b[0] === 0x89 && ascii(b, 1, 3) === 'PNG') {
    return { width: be32(b, 16), height: be32(b, 20) }
  }
  if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8) {
    // Walk the markers to the first start-of-frame (SOF0–SOF15, except the
    // DHT, JPG and DAC markers that share the range).
    let at = 2
    while (at + 9 < b.length && b[at] === 0xff) {
      const marker = b[at + 1]
      const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)
      if (isFrame) return { width: be16(b, at + 7), height: be16(b, at + 5) }
      at += 2 + be16(b, at + 2)
    }
  }
  return undefined
}

/**
 * Width ÷ height of every image in a folder, keyed by the path it is served
 * at (`urlPrefix` + file name). Runs in Node, from the `virtual:image-aspects`
 * plugin in astro.config.mjs: pages prerender in workerd, which cannot read
 * public/, so the sizes are read here and handed over as a module.
 */
export function readImageAspects(dir: string, urlPrefix: string): Record<string, number> {
  const aspects: Record<string, number> = {}
  for (const name of readdirSync(dir)) {
    const size = sizeFromHeader(readFileSync(join(dir, name)))
    if (size && size.height > 0) aspects[urlPrefix + name] = size.width / size.height
  }
  return aspects
}
