/// <reference types="vite/client" />

/**
 * window.Quasar is loaded via CDN before the bundle.
 * Declaring the global for TypeScript (used in main.ts).
 */
declare const Quasar: {
  install(app: import('vue').App, options?: Record<string, unknown>): void
}

/**
 * window.Pinia is loaded via CDN before the bundle.
 */
declare const Pinia: typeof import('pinia')
