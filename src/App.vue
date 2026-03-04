<template>
  <div class="q-pa-md bg-grey-9 text-white" style="position: relative">
    <q-inner-loading :showing="store.loading" color="white" />

    <q-list dark bordered separator style="max-width: 318px">
      <q-item clickable v-ripple>
        <q-item-section>CDN for production</q-item-section>
      </q-item>

      <q-item clickable v-ripple>
        <q-item-section>
          <q-item-label>DEV</q-item-label>
          <q-item-label caption>Dev Server with DevTools</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>

    <div v-if="store.done" class="text-positive q-mt-sm">done</div>
  </div>
</template>

<script setup lang="ts">
import '@/index.css'
import { onMounted }   from 'vue'
import { useCdnStore } from '@/stores/demo'

const store = useCdnStore()

onMounted(() => { store.load() })
</script>
