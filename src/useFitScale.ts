import { useEffect, useState } from 'react'

interface Options {
  /** Height of the shell when scale=1 (px). The scaled rendered height = shell * scale. */
  shellHeight: number
  /** Vertical space taken by chrome above + below the shell (topbar, bottom padding). Not scaled. */
  chromeHeight: number
  /** Floor: don't scale the shell below this rendered height (px). When the viewport can't even
   *  accommodate this floor, the shell is held at minScale and overflows the bottom. */
  minRenderedHeight: number
  enabled: boolean
}

// Scale that fits a fixed-size shell into the current viewport height,
// accounting for non-scaling chrome above/below. Clamped to [minScale, 1].
//
// Algebra:  shellHeight * scale + chromeHeight ≤ viewportHeight
//   ⇒  scale ≤ (viewportHeight - chromeHeight) / shellHeight
//
// SSR-safe: returns 1 on the server, computes the real value on mount.
export function useFitScale(opts: Options): number {
  const { shellHeight, chromeHeight, minRenderedHeight, enabled } = opts
  const [scale, setScale] = useState(1)

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      setScale(1)
      return
    }
    const update = () => {
      const available = window.innerHeight - chromeHeight
      const ideal = available / shellHeight
      const min = minRenderedHeight / shellHeight
      setScale(Math.max(min, Math.min(1, ideal)))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [shellHeight, chromeHeight, minRenderedHeight, enabled])

  return scale
}
