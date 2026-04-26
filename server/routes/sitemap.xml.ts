export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = (config.public.siteUrl || 'http://localhost:3000').replace(/\/$/, '')
  const urls = [
    '/',
    '/contact',
    '/privacy',
    '/terms',
    '/auth/login',
    '/auth/signup'
  ]

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n') +
    `\n</urlset>\n`

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return body
})
