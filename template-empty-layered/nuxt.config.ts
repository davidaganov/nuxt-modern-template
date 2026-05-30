import { fileURLToPath } from "node:url"

const rootDir = fileURLToPath(new URL(".", import.meta.url))

export default defineNuxtConfig({
  compatibilityDate: "2025-05-28",
  devtools: { enabled: true },

  extends: ["./layers/ui", "./layers/base"],

  alias: {
    "@app": fileURLToPath(new URL("./app", import.meta.url)),
    "@ui": fileURLToPath(new URL("./layers/ui/app", import.meta.url)),
    "@base": fileURLToPath(new URL("./layers/base/app", import.meta.url))
  },

  modules: [
    // @webstack:modules
  ],

  app: {
    head: {
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicons/favicon.ico" }]
    }
  },

  css: [
    "@/assets/styles/main.css",
    // @webstack:css
  ],

  // @webstack:config
})
