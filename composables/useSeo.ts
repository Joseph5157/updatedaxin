export interface SeoOptions {
  title: string
  description: string
  path?: string
  image?: string
}

export const useSeo = ({ title, description, path = '/', image }: SeoOptions) => {
  const runtimeConfig = useRuntimeConfig()
  const siteUrl = runtimeConfig.public.siteUrl || 'https://plagexpert.in'
  const canonicalUrl = new URL(path, siteUrl).toString()

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: canonicalUrl,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    ogImage: image
  })

  useHead({
    link: [{ rel: 'canonical', href: canonicalUrl }]
  })
}

export const usePageSeo = useSeo
