<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    description?: string
  }>(),
  {
    title: "Nuxt Modern Template",
    description: "Starter template"
  }
)
</script>

<template>
  <div
    style="
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100%;
      background: #050a14;
      color: white;
      padding: 64px;
      font-family: sans-serif;
    "
  >
    <div style="font-size: 48px; font-weight: 700; margin-bottom: 16px">
      {{ title }}
    </div>
    <div style="font-size: 24px; opacity: 0.8">
      {{ description }}
    </div>
  </div>
</template>
