/**
 * Returns a fully navigable URL for use in `<a href>`, RSS links, and sitemaps.
 * e.g. `/posts/my-post/`
 */
export function getPostUrl(id: string): string {
  return `/posts/${id}/`
}

/**
 * Returns the cover image URL for a post, falling back to its generated OG image.
 */
export function getPostCoverImage(id: string, image?: string): string {
  return image ?? getPostUrl(id).replace(/\/$/, '.png')
}
