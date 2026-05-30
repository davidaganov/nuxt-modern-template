import { absoluteUrl, normalizeSiteUrl } from "@/utils/seo"

export const useSiteHead = () => {
  const route = useRoute()
  const runtimeConfig = useRuntimeConfig()
  const siteUrl = computed(() => normalizeSiteUrl(runtimeConfig.public.siteUrl))

  const canonicalUrl = computed(() => absoluteUrl(siteUrl.value, route.path || "/"))

  useHead({
    link: [{ rel: "canonical", href: canonicalUrl }]
  })

  useSeoMeta({
    ogSiteName: "Nuxt Modern Template",
    twitterCard: "summary_large_image"
  })

  return { siteUrl, canonicalUrl }
}
