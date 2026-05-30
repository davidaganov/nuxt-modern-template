<script setup lang="ts">
import { ROUTE_PATH } from "@base/types"
import UiButton from "@ui/components/ui/UiButton.vue"

// @webstack:i18n-locale-path

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { data: post } = await useBlogPost(slug.value)
</script>

<template>
  <article
    v-if="post"
    class="blog-post"
  >
    <h1 class="blog-post__title">
      {{ post.title }}
    </h1>
    <ContentRenderer
      :value="post"
      class="blog-post__body"
    />

    <UiButton
      type="outline"
      class="blog-post__btn"
      :to="ROUTE_PATH.BLOG"
    >
      <!-- @webstack:blog-return-button -->
      ← Return
    </UiButton>
  </article>
</template>

<style scoped>
.blog-post {
  max-width: 42rem;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  color: #e5e7eb;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.blog-post__title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: white;
  width: 100%;
  text-align: left;
}

.blog-post__body {
  width: 100%;
  text-align: left;
}

.blog-post__body :deep(h1) {
  font-size: 1.5rem;
  margin: 1.5rem 0 0.75rem;
}

.blog-post__body :deep(p) {
  line-height: 1.7;
  margin-bottom: 1rem;
}

.blog-post__btn {
  margin-top: 2rem;
  max-width: 20rem;
  width: 100%;
}
</style>
