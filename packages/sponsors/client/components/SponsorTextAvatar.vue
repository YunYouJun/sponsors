<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  name: string
  rounded?: boolean
}>()

const fontSize = computed(() => {
  const len = props.name.length
  if (len <= 3)
    return 56
  if (len <= 6)
    return 46
  if (len <= 8)
    return 36
  return 30
})
</script>

<template>
  <div
    class="sponsor-text-avatar size-64 inline-flex items-center justify-center bg-slate-200 p-8 text-center text-slate-800 dark:bg-slate-700 dark:text-slate-100"
    :class="{
      'rounded-full': props.rounded,
    }"
    :style="{
      fontSize: `${fontSize}px`,
    }"
  >
    {{ name }}
  </div>
</template>
