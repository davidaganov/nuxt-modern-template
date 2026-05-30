const blogLocalePrefix = (locale: string) => `/blog/${locale}`

export const useBlogPosts = () => {
  const nuxtApp = useNuxtApp()
  const locale = computed(() => (nuxtApp.$i18n?.locale.value as string) ?? "en")

  return useAsyncData(
    () => `blog-posts-${locale.value}`,
    () =>
      queryCollection("blog")
        .where("path", "LIKE", `${blogLocalePrefix(locale.value)}%`)
        .order("date", "DESC")
        .all()
  )
}

export const useBlogPost = (slug: string) => {
  const nuxtApp = useNuxtApp()
  const locale = computed(() => (nuxtApp.$i18n?.locale.value as string) ?? "en")

  return useAsyncData(
    () => `blog-post-${locale.value}-${slug}`,
    () => queryCollection("blog").path(`${blogLocalePrefix(locale.value)}/${slug}`).first()
  )
}
