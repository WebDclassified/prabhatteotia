import { useEffect } from 'react'
import { useLocation } from 'react-router'

import { brand, profile, siteUrl } from '../content'

const defaultDescription = profile.bio[0]

type Meta = {
  title?: string
  description?: string
  /** Set false for error pages: no canonical link, `robots: noindex`. */
  index?: boolean
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  el.href = href
}

/**
 * Title, description, canonical URL and social tags for the current screen.
 * Error pages pass `index: false`: no canonical, and `robots: noindex`.
 */
export function useMeta({ title, description, index = true }: Meta = {}) {
  const { pathname } = useLocation()
  useEffect(() => {
    const pageTitle = title ? `${title} / ${brand.name}` : `${brand.name} / portfolio terminal`
    const desc = description ?? defaultDescription
    const url = `${siteUrl}${pathname}`
    document.title = pageTitle
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', pageTitle)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', pageTitle)
    setMeta('name', 'twitter:description', desc)
    if (index) {
      setMeta('name', 'robots', 'index,follow')
      setCanonical(url)
    } else {
      setMeta('name', 'robots', 'noindex')
      document.head.querySelector('link[rel="canonical"]')?.remove()
    }
  }, [title, description, index, pathname])
}
