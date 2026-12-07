// The Worker in front of the static site. Known pages and files go straight to
// the built assets; an unknown page gets the SPA's own 404 screen with a real
// 404 status and `noindex`, so a miss is never indexed and never a soft 404.
import { pageRoutes } from '../lib/routes'

type Env = {
  ASSETS: Fetcher
}

const PAGES = new Set(pageRoutes)

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const isFile = /\.[^/]+$/.test(url.pathname)
    if ((request.method !== 'GET' && request.method !== 'HEAD') || isFile) return env.ASSETS.fetch(request)

    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname
    if (PAGES.has(path)) return env.ASSETS.fetch(request)

    const miss = await env.ASSETS.fetch(new URL('/index.html', url).toString())
    const headers = new Headers(miss.headers)
    headers.set('x-robots-tag', 'noindex')
    return new Response(miss.body, { status: 404, headers })
  },
}
