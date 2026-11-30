import { useEffect, useState } from 'react'

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/'
  return pathname.replace(/\/+$/, '') || '/'
}

export function usePathname(): string {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  )

  useEffect(() => {
    function handlePopState() {
      setPathname(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return pathname
}

export function navigateTo(href: string, e?: React.MouseEvent) {
  if (typeof window === 'undefined') return

  // Let modified clicks (Ctrl/Cmd/middle-click) behave normally
  if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) {
    return
  }

  const currentPath = normalizePath(window.location.pathname)

  // Pure hash link (e.g. "#waitlist", "#how", "#")
  if (href.startsWith('#')) {
    if (currentPath !== '/') {
      e?.preventDefault()
      const nextUrl = href === '#' ? '/' : `/${href}`
      window.history.pushState({}, '', nextUrl)
      window.dispatchEvent(new PopStateEvent('popstate'))
      if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const target = document.querySelector(href)
            if (target) target.scrollIntoView({ behavior: 'smooth' })
          }, 60)
        })
      }
    }
    return
  }

  // Internal route (e.g. "/", "/about", "/#waitlist")
  if (href.startsWith('/')) {
    e?.preventDefault()
    const [rawPath, hashPart] = href.split('#')
    const targetPath = normalizePath(rawPath || '/')
    const fullUrl = hashPart ? `${targetPath === '/' ? '' : targetPath}/#${hashPart}` : targetPath

    if (targetPath !== currentPath || window.location.hash !== (hashPart ? `#${hashPart}` : '')) {
      window.history.pushState({}, '', fullUrl)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }

    if (hashPart) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hashPart)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }, 60)
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
