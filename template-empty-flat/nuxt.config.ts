import { fileURLToPath } from "node:url"

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-05-28",
  devtools: { enabled: true },

  alias: {
    "@": fileURLToPath(new URL("./app", import.meta.url))
  },

  app: {
    head: {
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicons/favicon.ico" }]
    }
  },

  modules: [
    // @webstack:modules
  ],

  css: [
    "@/assets/styles/main.css",
    // @webstack:css
  ],

  // @webstack:config
})
