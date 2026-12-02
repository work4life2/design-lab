import { useEffect, useState } from 'react'

/** Tiny history router — the lab has a handful of routes and doesn't need a dependency for it. */

export function navigate(to: string, replace = false) {
  if (replace) history.replaceState(null, '', to)
  else history.pushState(null, '', to)
  window.dispatchEvent(new Event('lab:navigate'))
}

export function useLocation() {
  const [loc, setLoc] = useState(() => ({ path: location.pathname, search: location.search }))
  useEffect(() => {
    const h = () => setLoc({ path: location.pathname, search: location.search })
    window.addEventListener('popstate', h)
    window.addEventListener('lab:navigate', h)
    return () => {
      window.removeEventListener('popstate', h)
      window.removeEventListener('lab:navigate', h)
    }
  }, [])
  return { ...loc, query: new URLSearchParams(loc.search) }
}

/** Build a URL keeping the current query (mode/lang/embed) and overriding some keys. */
export function withQuery(path: string, patch: Record<string, string | null> = {}) {
  const q = new URLSearchParams(location.search)
  for (const [k, v] of Object.entries(patch)) {
    if (v === null) q.delete(k)
    else q.set(k, v)
  }
  const s = q.toString()
  return s ? `${path}?${s}` : path
}

export function Link({ to, children, className, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
