import aspects from 'virtual:image-aspects'

/**
 * Width ÷ height of an image under public/assets/images (a src such as
 * `/assets/images/x.webp`), read at build time. Undefined for a remote image
 * or one the build did not find.
 */
export function imageAspect(src: string): number | undefined {
  return aspects[src]
}
