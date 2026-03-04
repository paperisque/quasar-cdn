import { defineConfig } from 'vite'
import vue              from '@vitejs/plugin-vue'
import { quasar }       from '@quasar/vite-plugin'
import { resolve }      from 'path'
import { renameSync, mkdirSync } from 'fs'

/**
 * Build: Publications App → ../dashboard.js (IIFE)
 *
 * Vue and Quasar are not bundled — they are loaded via CDN in home.php.
 * Rollup replaces imports with global variables:
 *   import { ref }    from 'vue'    →  const { ref }    = Vue
 *   import { Notify } from 'quasar' →  const { Notify } = Quasar
 */
export default defineConfig(({ mode, command }) => ({
  plugins: [
    vue(),
    // @quasar/vite-plugin is dev-only: sets define flags and transforms imports.
    // Not needed in build — quasar is external (CDN UMD), and `import { X } from 'quasar'`
    // must remain as-is so Rollup can replace it with `const { X } = Quasar`.
    ...(command === 'serve' ? [
      quasar(),
      {
        // quasar.client.js defines the Quasar variable but does not export it.
        // This plugin adds `export default Quasar` in dev mode.
        name: 'quasar-default-export',
        transform(code: string, id: string) {
          if (id.includes('quasar.client.js')) {
            return { code: code + '\nexport default Quasar;\n', map: null }
          }
        },
      },
    ] : []),
    {
      name: 'move-css',
      closeBundle() {
        const src  = resolve(__dirname, './build/style.css')
        const dest = resolve(__dirname, './build/css/demo.css')
        mkdirSync(resolve(__dirname, './build/css'), { recursive: true })
        renameSync(src, dest)
      },
    },
  ],

  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },

  // Do not pre-bundle quasar — otherwise the transform plugin won't be able to add the default export
  optimizeDeps: {
    exclude: ['quasar'],
  },

  // ── Dev-Server ────────────────────────────────────────────────────
  server: {
    proxy: Object.fromEntries(
      ['/api'].map(p => [p, {
        target:       'https://yourdomain.com',
        changeOrigin: true,
        secure:       false,
      }]),
    ),
  },

  // ── Build ─────────────────────────────────────────────────────────
  build: {
    lib: {
      entry:   resolve(__dirname, 'src/main.ts'),
      name:    'DemoApp',
      formats: ['iife'],
    },

    outDir:      resolve(__dirname, './build'),
    emptyOutDir: false,
    sourcemap:   true,

    rollupOptions: {
      external: ['vue', 'quasar', 'pinia'],
      output: {
        entryFileNames: 'js/demo.js',
        globals: {
          vue:    'Vue',
          quasar: 'Quasar',
          pinia:  'Pinia',
        },
        assetFileNames: '[name].[ext]',
      },
    },

    minify: mode !== 'development',
  },
}))
