<script setup lang="ts">
import { ROUTE_PATH } from "@base/types"
import UiButton from "@ui/components/ui/UiButton.vue"

// @webstack:i18n-locale-path

const { data: posts } = await useBlogPosts()

const postSlug = (path: string) => path.split("/").pop() ?? ""
</script>

<template>
  <div class="blog-page">
    <h1 class="blog-page__title">
      <!-- @webstack:blog-title -->Blog
    </h1>

    <ul class="blog-page__list">
      <li
        v-for="post in posts || []"
        :key="post.path"
        class="blog-page__item"
      >
        <NuxtLink :to="`/blog/${postSlug(post.path)}`">
          <span class="blog-page__post-title">{{ post.title }}</span>
          <span class="blog-page__post-desc">{{ post.description }}</span>
        </NuxtLink>
      </li>
    </ul>

    <UiButton
      type="outline"
      class="blog-page__btn"
      :to="ROUTE_PATH.HOME"
    >
      <!-- @webstack:blog-return-button -->
      ← Return
    </UiButton>
  </div>
</template>

<style scoped>
.blog-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 40rem;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  color: white;
  text-align: center;
}

.blog-page__title {
  font-size: 2.25rem;
  font-weight: 700;
  letter-spacing: -0.05em;
  margin-bottom: 1.5rem;
}

.blog-page__list {
  list-style: none;
  padding: 0;
  margin: 0 0 2rem;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.blog-page__item a {
  display: block;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  text-decoration: none;
  color: inherit;
  text-align: left;
}

.blog-page__post-title {
  display: block;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.blog-page__post-desc {
  font-size: 0.875rem;
  color: #9ca3af;
}

.blog-page__btn {
  margin-top: 0.5rem;
  max-width: 20rem;
  width: 100%;
}
</style>
