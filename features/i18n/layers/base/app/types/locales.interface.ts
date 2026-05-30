import type { LOCALES } from "./enums/locales.enum"

export type Locale = (typeof LOCALES)[keyof typeof LOCALES]
