import { useEffect, useState, type ReactNode } from 'react'

// Renders nothing on the server and during hydration, then mounts its
// children after the first client commit. For UI that depends on browser
// state (localStorage, injected third-party scripts) and so can't match the
// build-time HTML from src/entry-server.tsx.
export function ClientOnly({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false)
  // eslint-disable-next-line react-hooks/set-state-in-effect -- deliberate one-shot post-hydration mount
  useEffect(() => setMounted(true), [])
  return mounted ? children : null
}
