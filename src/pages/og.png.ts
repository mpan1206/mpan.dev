import type { APIRoute } from 'astro'
import config from '@/config'
import { getDefaultTheme } from '@/lib/og/theme'
import { DefaultOGTemplate } from '@/lib/og/templates'
import { renderCachedOGResponse } from '@/lib/og/renderer'

export const GET: APIRoute = async () => {
  const title = config.site.meta.title
  const description = config.site.meta.description
  const theme = await getDefaultTheme()
  const template = new DefaultOGTemplate(title, description, theme)

  return renderCachedOGResponse({
    key: 'site-og',
    contentParts: [title, description],
    template,
  })
}
