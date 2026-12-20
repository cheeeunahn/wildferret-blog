import { Icon } from '@astryxdesign/core/Icon'
import { IconButton } from '@astryxdesign/core/IconButton'

interface Props {
  direction: 'previous' | 'next'
  label: string
}

/**
 * An arrow under a `[carousel]` in an article body. Rendered by ArticleBody.astro
 * WITHOUT a client:* directive, so it is static HTML and ships no JS — it is not
 * an island. ArticleBody's is:inline script finds it by `data-carousel-step` and
 * scrolls the strip; with no JS the controls stay hidden and the strip still
 * scrolls by swipe or trackpad.
 */
export default function CarouselButton({ direction, label }: Props) {
  return (
    <IconButton
      label={label}
      variant="secondary"
      size="sm"
      data-carousel-step={direction === 'next' ? '1' : '-1'}
      icon={<Icon icon={direction === 'next' ? 'chevronRight' : 'chevronLeft'} />}
    />
  )
}
