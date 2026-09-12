<script setup lang="ts">
import { ROUTE_PATH } from "@base/types"
import AboutInfo from "@base/components/pages/about/AboutInfo.vue"
import UiButton from "@ui/components/ui/UiButton.vue"

// @webstack:i18n-locale-path
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
    <h1 class="text-4xl font-bold text-white tracking-tighter mb-4">
      <!-- @webstack:about-title -->
      About
    </h1>

    <p class="max-w-lg mx-auto text-gray-400 text-lg leading-relaxed mb-10">
      <!-- @webstack:about-description -->
      This template is a starting point for your modern Nuxt 4 project.
    </p>

    <AboutInfo />

    <UiButton
      type="outline"
      class="mt-8 max-w-xs w-full"
      :to="ROUTE_PATH.HOME"
    >
      <!-- @webstack:about-return-button -->
      ← Return
    </UiButton>
  </div>
</template>
