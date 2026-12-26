<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { isDark, toggleDark } from '../composables'

const { t, availableLocales, locale } = useI18n()
function toggleLocales() {
  // change to some real logic
  const locales = availableLocales
  locale.value = locales[(locales.indexOf(locale.value) + 1) % locales.length]
}
</script>

<template>
  <button type="button" class="mx-1 icon-btn" :aria-pressed="isDark" :aria-label="t('button.toggle_dark')" :title="t('button.toggle_dark')" @click="toggleDark()">
    <div class="i-carbon-sun dark:i-carbon-moon" />
  </button>

  <a v-if="availableLocales.length > 1" class="mx-1 icon-btn" :class="locale === 'en' ? 'rotate-y-180' : ''" :title="t('button.toggle_langs')" @click="toggleLocales">
    <div i-ri-translate />
  </a>
</template>
