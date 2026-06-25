import { useEffect, useState } from 'react'

// True when window width is at or above `breakpoint`. SSR-safe: returns false
// on the server, hydrates to the correct value on the client.
export function useViewportAbove(breakpoint: number): boolean {
  const [above, setAbove] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth >= breakpoint
  })

  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${breakpoint}px)`)
    const onChange = (e: MediaQueryListEvent) => setAbove(e.matches)
    setAbove(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [breakpoint])

  return above
}
