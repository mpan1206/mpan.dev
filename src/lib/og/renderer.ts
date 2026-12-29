import satori from 'satori'
import sharp from 'sharp'
import { getCachedOgImage, setCachedOgImage } from './cache'
import { getFontBuffer } from './fonts'
import type { OGTemplate } from './types'

const OG_TEMPLATE_VERSION = 'v1'

const OG_IMAGE_HEADERS = {
  'Content-Type': 'image/png',
  'Cache-Control': 'public, max-age=86400, must-revalidate',
} as const

export async function renderOG(template: OGTemplate): Promise<Buffer> {
  const fontData = await getFontBuffer()
  const vdom = template.render() as unknown as Parameters<typeof satori>[0]

  // 1. Render HTML-like structure into SVG using Satori
  const svg = await satori(vdom, {
    width: 1200,
    height: 630,
    fonts: [
      {
        name: 'Noto Sans SC',
        data: fontData,
        weight: 700,
        style: 'normal',
      },
    ],
  })

  // 2. Convert SVG into PNG buffer using Sharp
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer()
  return pngBuffer
}

export async function renderCachedOGResponse(options: {
  key: string
  contentParts: string[]
  template: OGTemplate
}): Promise<Response> {
  const { key, contentParts, template } = options
  const contentToHash = [
    OG_TEMPLATE_VERSION,
    template.constructor.name,
    JSON.stringify(template.getTheme()),
    ...contentParts,
  ].join('|')

  const cached = await getCachedOgImage(key, contentToHash)
  if (cached) {
    return new Response(new Uint8Array(cached), { headers: OG_IMAGE_HEADERS })
  }

  const imageBuffer = await renderOG(template)
  await setCachedOgImage(key, contentToHash, imageBuffer)

  return new Response(new Uint8Array(imageBuffer), { headers: OG_IMAGE_HEADERS })
}
