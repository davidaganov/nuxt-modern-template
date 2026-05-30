# Nuxt Modern Template

**[Repository](https://github.com/davidaganov/nuxt-modern-template)** | **[Docs](https://aganov.dev/en/docs/guides/templates/nuxt-modern-template)**

Nuxt 4 template source for [@davidaganov/stack](https://www.npmjs.com/package/@davidaganov/stack): optional Tailwind CSS, Pinia, i18n, SEO, Content, and Vitest.

This repository is **generator source**, not a runnable app. Use the stack CLI to produce a project.

## Generate a project

```bash
npx @davidaganov/stack
```

Pick **Nuxt Modern Template**, then choose architecture and features:

| Architecture | Description                               |
| :----------- | :---------------------------------------- |
| **Flat**     | Single `app/` directory                   |
| **Layered**  | Root `app/` + `layers/base` + `layers/ui` |

Optional modules: **Tailwind CSS**, **Pinia**, **i18n**, **SEO**, **Content**, **Tests**.

## Layout

| Path                                                | Purpose            |
| :-------------------------------------------------- | :----------------- |
| `template-empty-flat/` / `template-empty-layered/`  | Bare Nuxt projects |
| `features/demo-pages-flat/` / `demo-pages-layered/` | Demo routes and UI |
| `features/<name>/`                                  | Optional modules   |

Requirements: Node.js **>= 22.5**

## License

MIT © [David Aganov](https://aganov.dev/en)
