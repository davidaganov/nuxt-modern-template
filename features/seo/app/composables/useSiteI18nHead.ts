import { absoluteUrl, normalizeSiteUrl } from "@/utils/seo"

export const useSiteI18nHead = () => {
  const route = useRoute()
  const runtimeConfig = useRuntimeConfig()
  const { locale, defaultLocale } = useI18n()
  const siteUrl = computed(() => normalizeSiteUrl(runtimeConfig.public.siteUrl))
  const defaultLocaleCode = computed(() => String(defaultLocale))

  const pathForLocale = (code: string) => {
    const path = route.path || "/"
    if (code === defaultLocaleCode.value) return path.replace(/^\/(en|ru)(?=\/|$)/, "") || "/"
    if (path === "/") return `/${code}`
    return path.startsWith(`/${code}`) ? path : `/${code}${path}`
  }

  const canonicalUrl = computed(() =>
    absoluteUrl(siteUrl.value, pathForLocale(String(locale.value)))
  )

  useHead({
    link: [{ rel: "canonical", href: canonicalUrl }],
    htmlAttrs: { lang: () => String(locale.value) }
  })

  useSeoMeta({
    ogSiteName: "Nuxt Modern Template",
    twitterCard: "summary_large_image"
  })

  return { siteUrl, canonicalUrl }
}
