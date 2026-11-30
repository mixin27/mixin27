
import { siteConfig } from '@/data/config'
import { getBaseUrl } from './utils'

/** Site-wide share image (app/opengraph-image.png). Pages that set their own
 * `openGraph` replace the inherited one, so they fall back to this. */
export const SITE_OG_IMAGE = '/opengraph-image.png'

interface OGMetadataOptions {
  title: string
  description?: string
  url?: string
  /** Page-specific share image; defaults to SITE_OG_IMAGE. */
  image?: string
}

/**
 * Generate metadata with Open Graph and Twitter card fields
 */
export function generateOGMetadata({
  title,
  description,
  url,
  image,
}: OGMetadataOptions) {
  const baseUrl = getBaseUrl()
  const fullUrl = url ? `${baseUrl}${url}` : baseUrl

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: siteConfig.name,
      images: [{ url: image ?? SITE_OG_IMAGE, alt: title }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image ?? SITE_OG_IMAGE],
      creator: '@kyawzayartun98',
    },
  }
}
