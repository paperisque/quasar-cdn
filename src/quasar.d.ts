/**
 * Minimal types for Quasar utilities used in the project.
 * Quasar is loaded via CDN (external in vite.config.ts),
 * so the package doesn't need to be installed — only types are declared.
 */
declare module 'quasar' {

  // ── Quasar Vue plugin (default export) ────────────────────────────
  // Dev: added by the quasar-default-export plugin in vite.config.ts
  // Build: Rollup replaces it with the window.Quasar global (CDN UMD)
  import type { Plugin } from 'vue'
  const QuasarPlugin: Plugin
  export default QuasarPlugin

  // ── date ────────────────────────────────────────────────────────────
  export const date: {
    formatDate(date: Date | string | number, mask: string): string
  }

  // ── Notify ──────────────────────────────────────────────────────────
  export interface NotifyOptions {
    type?:     'positive' | 'negative' | 'warning' | 'info' | 'ongoing'
    message:   string
    caption?:  string
    timeout?:  number
    position?: 'top' | 'top-right' | 'top-left' | 'bottom' |
               'bottom-right' | 'bottom-left' | 'left' | 'right' | 'center'
  }
  export const Notify: {
    create(options: NotifyOptions): () => void
  }

  // ── Dialog ──────────────────────────────────────────────────────────
  export interface DialogChainObject {
    onOk(fn: (data?: unknown) => void): DialogChainObject
    onCancel(fn: () => void): DialogChainObject
    onDismiss(fn: () => void): DialogChainObject
  }
  export interface DialogOptions {
    title?:      string
    message?:    string
    ok?:         boolean | Record<string, unknown>
    cancel?:     boolean | Record<string, unknown>
    persistent?: boolean
  }
  export const Dialog: {
    create(options: DialogOptions): DialogChainObject
  }
}
