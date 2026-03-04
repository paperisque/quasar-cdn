import { createApp }   from 'vue'
import { createPinia } from 'pinia'
import Quasar, { Notify } from 'quasar'
import App from './App.vue'

const el = document.getElementById('app')
if (el) {
  const app = createApp(App)
  app.use(createPinia())
  app.use(Quasar, {
    plugins: { Notify },
    config: {
      notify: { position: 'top-right', timeout: 2500 },
    },
  })
  app.mount(el)
}
