import { defineStore } from 'pinia'
import { ref }         from 'vue'
import { Notify }      from 'quasar'

export const useCdnStore = defineStore('cdn', () => {

  const loading = ref(false)
  const done    = ref(false)

  const load = async (): Promise<void> => {
    loading.value = true
    done.value    = false

    await new Promise<void>(resolve => setTimeout(resolve, 2000))

    loading.value = false
    done.value    = true

    Notify.create({
      type:    'positive',
      message: 'done',
    })
  }

  return { loading, done, load }
})
