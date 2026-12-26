import { useColorMode } from '@vueuse/core'
import { computed } from 'vue'

const mode = useColorMode()
export const isDark = computed(() => mode.value === 'dark')

export function toggleDark() {
  mode.value = isDark.value ? 'light' : 'dark'
}
