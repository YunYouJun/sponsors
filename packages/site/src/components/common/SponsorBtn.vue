<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  color?: string
}>(), {
  color: 'purple',
})

const classes = computed(() => {
  return [
    `text-${props.color}-600`,
    `hover:bg-${props.color}-600`,
    props.color === 'dark' ? 'dark:text-gray-200' : `dark:text-${props.color}-300`,
    `focus:ring-${props.color}-600`,
  ]
})
</script>

<template>
  <div
    font="semibold"
    p="x-4 y-1"
    border="~ current"
    bg="transparent"
    text="lg"
    class="inline-flex items-center justify-center rounded-full transition hover:(border-transparent text-white) focus:(outline-none ring-2 ring-offset-2) dark:hover:text-white"
    :class="classes"
  >
    <slot />
  </div>
</template>
