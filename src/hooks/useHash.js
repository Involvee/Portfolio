import { useSyncExternalStore } from 'react'

const subscribe = (onChange) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** Current location.hash. Enough for a static site, so there is no router library. */
export const useHash = () => useSyncExternalStore(subscribe, () => window.location.hash)
