<script setup lang="ts">
import { ROUTE_PATH } from "@base/types"
import UiButton from "@ui/components/ui/UiButton.vue"

// @webstack:i18n-locale-path

const handleGetStarted = () => {
  console.log("Get Started")
}
</script>

<template>
  <div
    class="flex w-full gap-2 flex-col mt-8 max-w-[180px] md:gap-4 md:flex-row md:mt-12 md:max-w-[520px]"
  >
    <UiButton
      class="w-full"
      type="primary"
      @click="handleGetStarted"
    >
      <!-- @webstack:home-actions-get-started -->
      Get Started
    </UiButton>
    <UiButton
      class="w-full"
      type="outline"
      :to="ROUTE_PATH.ABOUT"
    >
      <!-- @webstack:home-actions-read-more -->
      Read More
    </UiButton>
    <!-- @webstack:home-actions-blog -->
  </div>
</template>
