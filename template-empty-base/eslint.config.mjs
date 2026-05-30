import { createConfigForNuxt } from "@nuxt/eslint-config/flat"
import configPrettier from "eslint-config-prettier"
import pluginPrettier from "eslint-plugin-prettier"
import { globalIgnores } from "eslint/config"

export default createConfigForNuxt({
  features: {
    typescript: true
  },
  dirs: {
    src: ["./"],
    pages: ["app/pages", "layers/**/app/pages"],
    layouts: ["app/layouts", "layers/**/app/layouts"],
    components: ["app/components", "layers/**/app/components"],
    composables: ["app/composables", "app/utils", "layers/**/app/composables", "layers/**/app/utils"],
    plugins: ["app/plugins", "layers/**/app/plugins"],
    middleware: ["app/middleware", "layers/**/app/middleware"],
    servers: ["server"],
    root: ["./"]
  }
})
  .append(
    globalIgnores([
      "**/dist/**",
      "**/.nuxt/**",
      "**/node_modules/**",
      "eslint.config.*"
    ])
  )
  .append({
    rules: {
      "vue/block-order": ["error", { order: ["script", "template", "style"] }],
      "vue/multi-word-component-names": "off"
    }
  })
  .append(configPrettier)
  .append({
    plugins: { prettier: pluginPrettier },
    rules: { "prettier/prettier": "error" }
  })
