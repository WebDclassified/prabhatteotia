// One list of every real page. The Worker uses it to tell a page from a miss,
// and the build uses it to write sitemap.xml, so a new screen is added once.
import { projects } from '../content'

export { siteUrl } from '../content'

const staticRoutes = ['/', '/projects', '/about', '/resume']

/** Every indexable page, home first, then the archive and its case files. */
export const pageRoutes: string[] = [...staticRoutes, ...projects.map((p) => `/projects/${p.id}`)]
