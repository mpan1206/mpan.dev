import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import type { CollectionEntry } from 'astro:content'
import { getDefaultTheme } from '@/lib/og/theme'
import { PostOGTemplate } from '@/lib/og/templates'
import { renderCachedOGResponse } from '@/lib/og/renderer'

export async function getStaticPaths() {
  const posts = await getCollection('posts')
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }))
}

export const GET: APIRoute = async ({ props, params }) => {
  const post = props.post as CollectionEntry<'posts'>
  const slug = params.slug as string

  const title = post.data.title || 'Untitled'
  const publishDate = post.data.publishDate
    ? new Date(post.data.publishDate).toISOString().split('T')[0]
    : undefined

  const theme = await getDefaultTheme()
  const template = new PostOGTemplate(title, publishDate, theme)

  return renderCachedOGResponse({
    key: slug,
    contentParts: [title, publishDate || ''],
    template,
  })
}
